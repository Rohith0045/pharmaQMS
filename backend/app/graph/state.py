from typing import TypedDict, List, Dict, Any, Optional

class ComplaintState(TypedDict):
    # Input
    complaint_id: str
    raw_text: str
    existing_db_complaints: Optional[List[Dict[str, Any]]]
    api_key: Optional[str]

    # Extracted metadata
    product_name: str
    product_type: str # API or FDF
    dosage_form: str
    batch_number: str
    manufacturing_site: str
    manufacturing_date: str
    expiry_date: str
    complainant_name: str
    complainant_type: str
    defect_category: str
    description: str

    # Completeness Agent Output
    completeness_score: int # 0-100
    is_complete: bool
    missing_fields: List[str]
    clarification_email: str

    # Risk Classification Agent Output
    risk_level: str # Critical, Major, Minor
    risk_score: float # 0.0 - 10.0
    risk_justification: str
    regulatory_escalation: bool # FDA 15-day Field Alert requirement

    # Duplicate Detection Agent Output
    is_duplicate: bool
    duplicate_of_id: Optional[str]
    similarity_score: float
    duplicate_rationale: str

    # RCA Agent Output
    root_cause_category: str
    root_cause_summary: str
    five_why_analysis: List[str]
    fishbone_analysis: Dict[str, List[str]] # Man, Machine, Material, Method, Measurement, Environment

    # CAPA Recommendation Agent Output
    immediate_action: str
    root_cause_capa: str
    corrective_action: str
    preventive_action: str
    effectiveness_check_plan: str
    suggested_capa_title: str

    # Summary & Reporting Agent Output
    health_hazard_evaluation: str
    customer_response_letter: str
    executive_summary: str
    
    # Audit log
    logs: List[str]
