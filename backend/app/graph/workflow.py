from langgraph.graph import StateGraph, END
from app.graph.state import ComplaintState
from app.graph.nodes import (
    ingestion_node,
    completeness_node,
    risk_classification_node,
    duplicate_detection_node,
    root_cause_analysis_node,
    capa_recommendation_node,
    summary_generation_node,
)

def build_complaint_workflow():
    """Builds and compiles the QMS Customer Complaint LangGraph StateGraph pipeline."""
    workflow = StateGraph(ComplaintState)

    # Add AI Agent Nodes
    workflow.add_node("ingestion", ingestion_node)
    workflow.add_node("completeness", completeness_node)
    workflow.add_node("risk_classification", risk_classification_node)
    workflow.add_node("duplicate_detection", duplicate_detection_node)
    workflow.add_node("root_cause_analysis", root_cause_analysis_node)
    workflow.add_node("capa_recommendation", capa_recommendation_node)
    workflow.add_node("summary_generation", summary_generation_node)

    # Set Entry Point
    workflow.set_entry_point("ingestion")

    # Define Linear State Transitions
    workflow.add_edge("ingestion", "completeness")
    workflow.add_edge("completeness", "risk_classification")
    workflow.add_edge("risk_classification", "duplicate_detection")
    workflow.add_edge("duplicate_detection", "root_cause_analysis")
    workflow.add_edge("root_cause_analysis", "capa_recommendation")
    workflow.add_edge("capa_recommendation", "summary_generation")
    workflow.add_edge("summary_generation", END)

    return workflow.compile()

complaint_agent_workflow = build_complaint_workflow()
