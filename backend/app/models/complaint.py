from sqlalchemy import Column, String, Text, Integer, Boolean, DateTime, Float, ForeignKey, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(String, primary_key=True, index=True) # e.g. CMP-2026-001
    title = Column(String, nullable=False)
    product_name = Column(String, nullable=False) # e.g., Amoxicillin 500mg, Paracetamol API
    product_type = Column(String, nullable=False, default="FDF") # API or FDF
    dosage_form = Column(String, nullable=True) # Tablet, Capsule, Bulk Powder, Injectable Vial
    batch_number = Column(String, nullable=False, index=True)
    manufacturing_site = Column(String, nullable=True)
    manufacturing_date = Column(String, nullable=True)
    expiry_date = Column(String, nullable=True)
    
    complainant_name = Column(String, nullable=True)
    complainant_type = Column(String, nullable=True) # Hospital, Pharmacy, Patient, Distributor, Regulator
    complainant_contact = Column(String, nullable=True)
    
    defect_category = Column(String, nullable=False) # Quality, Safety, Packaging, Contamination, Efficacy
    severity = Column(String, nullable=True) # High, Medium, Low
    description = Column(Text, nullable=False)
    raw_document_text = Column(Text, nullable=True)
    
    # QMS Workflow & AI State Fields
    status = Column(String, default="Logged") # Logged, Ingested, Incomplete, Under Investigation, CAPA Pending, Closed
    risk_level = Column(String, default="Medium") # Critical, Major, Minor
    regulatory_escalation = Column(Boolean, default=False) # FDA 15-day Field Alert Flag
    completeness_score = Column(Integer, default=0) # 0-100%
    missing_fields = Column(JSON, nullable=True) # list of missing fields
    
    is_duplicate = Column(Boolean, default=False)
    duplicate_of_id = Column(String, ForeignKey("complaints.id"), nullable=True)
    similarity_score = Column(Float, nullable=True)
    
    # RCA & Summary
    root_cause_category = Column(String, nullable=True)
    root_cause_summary = Column(Text, nullable=True)
    five_why_analysis = Column(JSON, nullable=True)
    fishbone_analysis = Column(JSON, nullable=True)
    health_hazard_evaluation = Column(Text, nullable=True)
    customer_response_letter = Column(Text, nullable=True)
    clarification_email = Column(Text, nullable=True)
    
    ai_full_payload = Column(JSON, nullable=True) # Stores complete LangGraph state output
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    capas = relationship("CAPA", back_populates="complaint", cascade="all, delete-orphan")
