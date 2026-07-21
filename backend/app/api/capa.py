from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.capa import CAPA
from app.schemas.complaint import CAPAResponse, CAPABase

router = APIRouter(prefix="/capa", tags=["CAPA"])

@router.get("/", response_model=List[CAPAResponse])
def list_capas(status: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(CAPA)
    if status:
        query = query.filter(CAPA.status == status)
    return query.order_by(CAPA.created_at.desc()).all()

@router.get("/{capa_id}", response_model=CAPAResponse)
def get_capa(capa_id: str, db: Session = Depends(get_db)):
    capa = db.query(CAPA).filter(CAPA.id == capa_id).first()
    if not capa:
        raise HTTPException(status_code=404, detail="CAPA not found")
    return capa

@router.patch("/{capa_id}", response_model=CAPAResponse)
def update_capa(capa_id: str, payload: CAPABase, db: Session = Depends(get_db)):
    capa = db.query(CAPA).filter(CAPA.id == capa_id).first()
    if not capa:
        raise HTTPException(status_code=404, detail="CAPA not found")
    
    capa.title = payload.title
    capa.immediate_action = payload.immediate_action
    capa.root_cause = payload.root_cause
    capa.corrective_action = payload.corrective_action
    capa.preventive_action = payload.preventive_action
    capa.effectiveness_check_plan = payload.effectiveness_check_plan
    capa.status = payload.status
    capa.assigned_to = payload.assigned_to
    capa.target_completion_date = payload.target_completion_date
    
    db.commit()
    db.refresh(capa)
    return capa
