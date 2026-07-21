from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime

class CAPABase(BaseModel):
    title: str
    immediate_action: Optional[str] = None
    root_cause: Optional[str] = None
    corrective_action: Optional[str] = None
    preventive_action: Optional[str] = None
    effectiveness_check_plan: Optional[str] = None
    status: str = "Draft"
    assigned_to: Optional[str] = "Quality Assurance Lead"
    target_completion_date: Optional[str] = None

class CAPACreate(CAPABase):
    complaint_id: str

class CAPAResponse(CAPABase):
    id: str
    complaint_id: str
    created_at: datetime

    class Config:
        from_attributes = True

class ComplaintCreate(BaseModel):
    title: str
    product_name: str
    product_type: str = "FDF" # API or FDF
    dosage_form: Optional[str] = None
    batch_number: str
    manufacturing_site: Optional[str] = "Site Alpha - Main Facility"
    manufacturing_date: Optional[str] = None
    expiry_date: Optional[str] = None
    complainant_name: Optional[str] = None
    complainant_type: Optional[str] = "Hospital"
    complainant_contact: Optional[str] = None
    defect_category: str = "Quality"
    severity: Optional[str] = "Medium"
    description: str
    raw_document_text: Optional[str] = None

class ComplaintResponse(BaseModel):
    id: str
    title: str
    product_name: str
    product_type: str
    dosage_form: Optional[str] = None
    batch_number: str
    manufacturing_site: Optional[str] = None
    manufacturing_date: Optional[str] = None
    expiry_date: Optional[str] = None
    complainant_name: Optional[str] = None
    complainant_type: Optional[str] = None
    complainant_contact: Optional[str] = None
    defect_category: str
    severity: Optional[str] = None
    description: str
    raw_document_text: Optional[str] = None
    status: str
    risk_level: str
    regulatory_escalation: bool
    completeness_score: int
    missing_fields: Optional[List[str]] = None
    is_duplicate: bool
    duplicate_of_id: Optional[str] = None
    similarity_score: Optional[float] = None
    root_cause_category: Optional[str] = None
    root_cause_summary: Optional[str] = None
    five_why_analysis: Optional[List[str]] = None
    fishbone_analysis: Optional[Dict[str, List[str]]] = None
    health_hazard_evaluation: Optional[str] = None
    customer_response_letter: Optional[str] = None
    clarification_email: Optional[str] = None
    ai_full_payload: Optional[Dict[str, Any]] = None
    created_at: datetime
    capas: List[CAPAResponse] = []

    class Config:
        from_attributes = True

class AnalyticsOverview(BaseModel):
    total_complaints: int
    open_complaints: int
    closed_complaints: int
    critical_risk_count: int
    major_risk_count: int
    minor_risk_count: int
    total_capas: int
    open_capas: int
    api_count: int
    fdf_count: int
    risk_breakdown: Dict[str, int]
    defect_category_breakdown: Dict[str, int]
    monthly_trends: List[Dict[str, Any]]
