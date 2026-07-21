from sqlalchemy import Column, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class CAPA(Base):
    __tablename__ = "capas"

    id = Column(String, primary_key=True, index=True) # e.g. CAPA-2026-001
    complaint_id = Column(String, ForeignKey("complaints.id"), nullable=False)
    title = Column(String, nullable=False)
    
    immediate_action = Column(Text, nullable=True) # Containment / Quarantine
    root_cause = Column(Text, nullable=True)
    corrective_action = Column(Text, nullable=True) # Action to fix current lot/process
    preventive_action = Column(Text, nullable=True) # Action to prevent future recurrence
    effectiveness_check_plan = Column(Text, nullable=True) # 30/60/90 day review timeline
    
    status = Column(String, default="Draft") # Draft, Open, In Progress, Effectiveness Pending, Closed
    assigned_to = Column(String, default="Quality Assurance Lead")
    target_completion_date = Column(String, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    complaint = relationship("Complaint", back_populates="capas")
