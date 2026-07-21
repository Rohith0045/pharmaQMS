import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.core.database import SessionLocal, engine, Base
from app.models.complaint import Complaint
from app.models.capa import CAPA
from app.graph.workflow import complaint_agent_workflow

def seed():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    samples = [
        {
            "id": "CMP-2026-001",
            "title": "Particulate Contamination in Amoxicillin 500mg Injection Vials",
            "product_name": "Amoxicillin Sodium 500mg Injection",
            "product_type": "FDF",
            "dosage_form": "Injectable Vial",
            "batch_number": "AMX-INJ-8821",
            "manufacturing_site": "Site Alpha - Sterile Facility (Hyderabad)",
            "manufacturing_date": "2026-02-10",
            "expiry_date": "2028-02-09",
            "complainant_name": "St. Jude Children's Research Hospital",
            "complainant_type": "Hospital",
            "defect_category": "Contamination",
            "severity": "High",
            "description": "Hospital pharmacy reported translucent grey particulate matter floating in 3 reconstituted vials of Amoxicillin 500mg Injection Batch AMX-INJ-8821. Two reconstituted solutions showed visible microscopic specks upon illumination inspection.",
            "raw_text": "OFFICIAL QUALITY COMPLAINT LETTER\nSender: St. Jude Children's Hospital Pharmacy\nDate: 2026-03-01\nSubject: Critical Particulate Matter in Amoxicillin Sodium 500mg Injection (Batch AMX-INJ-8821)\nWe are reporting floating particulates in reconstituted vials during routine IV preparation. Immediate evaluation requested."
        },
        {
            "id": "CMP-2026-002",
            "title": "Assay Out-of-Specification (OOS) - Metformin Hydrochloride API",
            "product_name": "Metformin Hydrochloride Bulk API",
            "product_type": "API",
            "dosage_form": "Bulk Powder",
            "batch_number": "MET-API-9904",
            "manufacturing_site": "Site Beta - API Synthesis Plant (Vizag)",
            "manufacturing_date": "2026-01-20",
            "expiry_date": "2029-01-19",
            "complainant_name": "Apex Formulations Inc.",
            "complainant_type": "Distributor",
            "defect_category": "Quality",
            "severity": "High",
            "description": "Formulator incoming QC testing returned Metformin HCl assay purity at 97.4% (specification is 98.5% - 101.0%). Moisture content also elevated at 0.85% (spec <= 0.5%). Batch retained in receiving warehouse pending supplier investigation.",
            "raw_text": "INCOMING RAW MATERIAL OOS NOTIFICATION\nCustomer: Apex Formulations\nMaterial: Metformin HCl API (Batch MET-API-9904)\nDefect: Assay low at 97.4% vs 98.5% minimum spec. High moisture content detected on Karl Fischer titration."
        },
        {
            "id": "CMP-2026-003",
            "title": "Blister Foil Delamination - Paracetamol 650mg Tablets",
            "product_name": "Paracetamol 650mg Tablets",
            "product_type": "FDF",
            "dosage_form": "Tablet",
            "batch_number": "PCM-650-3312",
            "manufacturing_site": "Site Gamma - Solid Oral Dosage Plant (Baddi)",
            "manufacturing_date": "2026-04-05",
            "expiry_date": "2029-04-04",
            "complainant_name": "MediQuick Retail Pharmacy Network",
            "complainant_type": "Pharmacy",
            "defect_category": "Packaging",
            "severity": "Medium",
            "description": "Retail pharmacy received 12 cartons where Alu-Alu blister foil layers were peeling apart along the edges, exposing tablets to ambient humidity. No tablet discoloration observed yet.",
            "raw_text": "RETAIL PACKAGING DEFECT REPORT\nCustomer: MediQuick Pharmacy\nProduct: Paracetamol 650mg Tablets (Batch PCM-650-3312)\nIssue: Alu-Alu foil sealing peeling along blister edges. 12 boxes affected."
        },
        {
            "id": "CMP-2026-004",
            "title": "Discoloration & Spots on Omeprazole Delayed-Release Capsules 20mg",
            "product_name": "Omeprazole Delayed-Release Capsules 20mg",
            "product_type": "FDF",
            "dosage_form": "Capsule",
            "batch_number": "OMP-20-4401",
            "manufacturing_site": "Site Gamma - Solid Oral Dosage Plant (Baddi)",
            "manufacturing_date": "2026-03-12",
            "expiry_date": "2028-03-11",
            "complainant_name": "Global Health Distributors Ltd",
            "complainant_type": "Distributor",
            "defect_category": "Quality",
            "severity": "Medium",
            "description": "Distributor reported yellowish discoloration spots on pink capsule shells in Batch OMP-20-4401 after 2 months in warehouse storage. Pellets inside remained intact.",
            "raw_text": "PRODUCT DEFECT COMPLAINT\nProduct: Omeprazole 20mg Capsules (Batch OMP-20-4401)\nIssue: Yellow spots appearing on capsule shell. Retain samples under ambient storage."
        }
    ]

    print("Seeding database with realistic Pharma API & FDF Complaints...")
    for item in samples:
        c = Complaint(
            id=item["id"],
            title=item["title"],
            product_name=item["product_name"],
            product_type=item["product_type"],
            dosage_form=item["dosage_form"],
            batch_number=item["batch_number"],
            manufacturing_site=item["manufacturing_site"],
            manufacturing_date=item["manufacturing_date"],
            expiry_date=item["expiry_date"],
            complainant_name=item["complainant_name"],
            complainant_type=item["complainant_type"],
            defect_category=item["defect_category"],
            severity=item["severity"],
            description=item["description"],
            raw_document_text=item["raw_text"],
            status="Logged"
        )
        db.add(c)
        db.commit()
        db.refresh(c)

        # Run LangGraph pipeline to generate complete initial AI analysis
        existing_other = [s for s in samples if s["id"] != item["id"]]
        initial_state = {
            "complaint_id": c.id,
            "raw_text": item["raw_text"],
            "existing_db_complaints": existing_other,
            "api_key": None,
            "product_name": c.product_name,
            "product_type": c.product_type,
            "dosage_form": c.dosage_form,
            "batch_number": c.batch_number,
            "manufacturing_site": c.manufacturing_site,
            "manufacturing_date": c.manufacturing_date,
            "expiry_date": c.expiry_date,
            "complainant_name": c.complainant_name,
            "complainant_type": c.complainant_type,
            "defect_category": c.defect_category,
            "description": c.description,
            "logs": []
        }

        res = complaint_agent_workflow.invoke(initial_state)

        c.status = "CAPA Pending"
        c.risk_level = res.get("risk_level", "Medium")
        c.regulatory_escalation = res.get("regulatory_escalation", False)
        c.completeness_score = res.get("completeness_score", 85)
        c.missing_fields = res.get("missing_fields", [])
        c.clarification_email = res.get("clarification_email")
        c.is_duplicate = res.get("is_duplicate", False)
        c.duplicate_of_id = res.get("duplicate_of_id")
        c.similarity_score = res.get("similarity_score")
        c.root_cause_category = res.get("root_cause_category")
        c.root_cause_summary = res.get("root_cause_summary")
        c.five_why_analysis = res.get("five_why_analysis")
        c.fishbone_analysis = res.get("fishbone_analysis")
        c.health_hazard_evaluation = res.get("health_hazard_evaluation")
        c.customer_response_letter = res.get("customer_response_letter")
        c.ai_full_payload = res

        capa_id = f"CAPA-{c.id.replace('CMP-', '')}"
        capa = CAPA(
            id=capa_id,
            complaint_id=c.id,
            title=res.get("suggested_capa_title", f"CAPA for {c.product_name}"),
            immediate_action=res.get("immediate_action"),
            root_cause=res.get("root_cause_capa"),
            corrective_action=res.get("corrective_action"),
            preventive_action=res.get("preventive_action"),
            effectiveness_check_plan=res.get("effectiveness_check_plan"),
            status="Open" if item["severity"] == "High" else "Draft",
            assigned_to="Quality Assurance Lead"
        )
        db.add(capa)
        db.commit()

    print(f"Successfully seeded {len(samples)} pharmaceutical complaints & CAPAs!")

if __name__ == "__main__":
    seed()
