import uuid
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, Header
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.complaint import Complaint
from app.models.capa import CAPA
from app.schemas.complaint import ComplaintCreate, ComplaintResponse
from app.services.document_parser import document_parser
from app.graph.workflow import complaint_agent_workflow

router = APIRouter(prefix="/complaints", tags=["Complaints"])

def run_agent_workflow_and_save(db: Session, complaint: Complaint, raw_text: str, api_key: Optional[str] = None):
    """Executes the full LangGraph multi-agent pipeline and persists results into DB."""
    # Get historical complaints for duplicate comparison
    existing = db.query(Complaint).filter(Complaint.id != complaint.id).all()
    existing_list = [
        {
            "id": c.id,
            "product_name": c.product_name,
            "batch_number": c.batch_number,
            "defect_category": c.defect_category,
            "description": c.description
        } for c in existing
    ]

    initial_state = {
        "complaint_id": complaint.id,
        "raw_text": raw_text or complaint.description,
        "existing_db_complaints": existing_list,
        "api_key": api_key,
        "product_name": complaint.product_name,
        "product_type": complaint.product_type,
        "dosage_form": complaint.dosage_form or "",
        "batch_number": complaint.batch_number,
        "manufacturing_site": complaint.manufacturing_site or "",
        "manufacturing_date": complaint.manufacturing_date or "",
        "expiry_date": complaint.expiry_date or "",
        "complainant_name": complaint.complainant_name or "",
        "complainant_type": complaint.complainant_type or "",
        "defect_category": complaint.defect_category,
        "description": complaint.description,
        "logs": []
    }

    # Execute LangGraph Pipeline
    final_state = complaint_agent_workflow.invoke(initial_state)

    # Update Complaint Record
    complaint.product_name = final_state.get("product_name") or complaint.product_name
    complaint.product_type = final_state.get("product_type") or complaint.product_type
    complaint.dosage_form = final_state.get("dosage_form") or complaint.dosage_form
    complaint.batch_number = final_state.get("batch_number") or complaint.batch_number
    complaint.manufacturing_site = final_state.get("manufacturing_site") or complaint.manufacturing_site
    complaint.manufacturing_date = final_state.get("manufacturing_date") or complaint.manufacturing_date
    complaint.expiry_date = final_state.get("expiry_date") or complaint.expiry_date
    complaint.complainant_name = final_state.get("complainant_name") or complaint.complainant_name
    complaint.complainant_type = final_state.get("complainant_type") or complaint.complainant_type
    complaint.defect_category = final_state.get("defect_category") or complaint.defect_category
    complaint.description = final_state.get("description") or complaint.description
    
    complaint.status = "Under Investigation" if final_state.get("is_complete") else "Incomplete"
    complaint.risk_level = final_state.get("risk_level", "Medium")
    complaint.regulatory_escalation = final_state.get("regulatory_escalation", False)
    complaint.completeness_score = final_state.get("completeness_score", 50)
    complaint.missing_fields = final_state.get("missing_fields", [])
    complaint.clarification_email = final_state.get("clarification_email")
    
    complaint.is_duplicate = final_state.get("is_duplicate", False)
    complaint.duplicate_of_id = final_state.get("duplicate_of_id")
    complaint.similarity_score = final_state.get("similarity_score")
    
    complaint.root_cause_category = final_state.get("root_cause_category")
    complaint.root_cause_summary = final_state.get("root_cause_summary")
    complaint.five_why_analysis = final_state.get("five_why_analysis")
    complaint.fishbone_analysis = final_state.get("fishbone_analysis")
    
    complaint.health_hazard_evaluation = final_state.get("health_hazard_evaluation")
    complaint.customer_response_letter = final_state.get("customer_response_letter")
    complaint.ai_full_payload = final_state

    # Auto-generate CAPA record
    capa_id = f"CAPA-{complaint.id.replace('CMP-', '')}"
    existing_capa = db.query(CAPA).filter(CAPA.id == capa_id).first()
    if not existing_capa:
        capa = CAPA(
            id=capa_id,
            complaint_id=complaint.id,
            title=final_state.get("suggested_capa_title", f"CAPA for {complaint.product_name}"),
            immediate_action=final_state.get("immediate_action"),
            root_cause=final_state.get("root_cause_capa"),
            corrective_action=final_state.get("corrective_action"),
            preventive_action=final_state.get("preventive_action"),
            effectiveness_check_plan=final_state.get("effectiveness_check_plan"),
            status="Draft",
            assigned_to="Quality Assurance Lead"
        )
        db.add(capa)
        complaint.status = "CAPA Pending"

    db.commit()
    db.refresh(complaint)
    return complaint


def generate_unique_complaint_id(db: Session) -> str:
    existing_ids = set(c[0] for c in db.query(Complaint.id).all())
    count = 1
    while f"CMP-2026-{count:03d}" in existing_ids:
        count += 1
    return f"CMP-2026-{count:03d}"


@router.get("/", response_model=List[ComplaintResponse])
def list_complaints(
    risk_level: Optional[str] = None,
    status: Optional[str] = None,
    product_type: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Complaint)
    if risk_level:
        query = query.filter(Complaint.risk_level == risk_level)
    if status:
        query = query.filter(Complaint.status == status)
    if product_type:
        query = query.filter(Complaint.product_type == product_type)
    if search:
        term = f"%{search}%"
        query = query.filter(
            (Complaint.title.like(term)) |
            (Complaint.id.like(term)) |
            (Complaint.product_name.like(term)) |
            (Complaint.batch_number.like(term))
        )
    return query.order_by(Complaint.created_at.desc()).all()


@router.get("/{complaint_id}", response_model=ComplaintResponse)
def get_complaint(complaint_id: str, db: Session = Depends(get_db)):
    complaint = db.query(Complaint).filter(Complaint.id == complaint_id).first()
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
    return complaint


@router.post("/", response_model=ComplaintResponse)
def create_complaint(
    payload: ComplaintCreate,
    x_groq_api_key: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    new_id = generate_unique_complaint_id(db)
    
    complaint = Complaint(
        id=new_id,
        title=payload.title,
        product_name=payload.product_name,
        product_type=payload.product_type,
        dosage_form=payload.dosage_form,
        batch_number=payload.batch_number,
        manufacturing_site=payload.manufacturing_site,
        manufacturing_date=payload.manufacturing_date,
        expiry_date=payload.expiry_date,
        complainant_name=payload.complainant_name,
        complainant_type=payload.complainant_type,
        complainant_contact=payload.complainant_contact,
        defect_category=payload.defect_category,
        severity=payload.severity,
        description=payload.description,
        raw_document_text=payload.raw_document_text or payload.description,
        status="Logged"
    )
    db.add(complaint)
    db.commit()
    db.refresh(complaint)

    # Run LangGraph pipeline
    return run_agent_workflow_and_save(db, complaint, complaint.raw_document_text, api_key=x_groq_api_key)


@router.post("/upload", response_model=ComplaintResponse)
async def upload_complaint_document(
    file: UploadFile = File(...),
    x_groq_api_key: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    contents = await file.read()
    raw_text = document_parser.parse_file(contents, file.filename)
    
    if not raw_text:
        raw_text = f"Uploaded document: {file.filename}. Content processing completed."

    new_id = generate_unique_complaint_id(db)
    
    complaint = Complaint(
        id=new_id,
        title=f"Ingested Complaint ({file.filename})",
        product_name="Under AI Extraction",
        product_type="FDF",
        batch_number="UNKNOWN",
        defect_category="Quality",
        description=raw_text[:1000],
        raw_document_text=raw_text,
        status="Ingested"
    )
    db.add(complaint)
    db.commit()
    db.refresh(complaint)

    return run_agent_workflow_and_save(db, complaint, raw_text, api_key=x_groq_api_key)


@router.post("/{complaint_id}/reanalyze", response_model=ComplaintResponse)
def reanalyze_complaint(
    complaint_id: str,
    x_groq_api_key: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    complaint = db.query(Complaint).filter(Complaint.id == complaint_id).first()
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
    
    return run_agent_workflow_and_save(db, complaint, complaint.raw_document_text or complaint.description, api_key=x_groq_api_key)
