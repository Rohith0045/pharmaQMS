import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchComplaintById, reanalyzeComplaint } from '../store/complaintSlice';
import RiskBadge from '../components/RiskBadge';
import CompletenessWidget from '../components/CompletenessWidget';
import DuplicateWidget from '../components/DuplicateWidget';
import RootCauseWidget from '../components/RootCauseWidget';
import CapaWidget from '../components/CapaWidget';
import SummaryWidget from '../components/SummaryWidget';
import { ArrowLeft, RefreshCw, Cpu, ShieldAlert, CheckCircle2, FileText, Activity } from 'lucide-react';

export const ComplaintDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedComplaint: complaint, loading, aiAnalyzing } = useSelector((state) => state.complaints);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    dispatch(fetchComplaintById(id));
  }, [dispatch, id]);

  const handleReanalyze = () => {
    dispatch(reanalyzeComplaint(id));
  };

  if (loading || !complaint) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 2rem', color: '#9ca3af' }}>
        Loading Complaint Investigation Workspace ({id})...
      </div>
    );
  }

  // Animated Timeline Steps
  const steps = [
    { label: 'Document Ingestion', completed: true },
    { label: 'Completeness Audit', completed: complaint.completeness_score > 0 },
    { label: 'ICH Q9 Risk Triage', completed: !!complaint.risk_level },
    { label: 'Duplicate Check', completed: complaint.similarity_score !== null },
    { label: '5-Why / Fishbone RCA', completed: !!complaint.root_cause_summary },
    { label: 'CAPA Formulation', completed: complaint.capas?.length > 0 },
    { label: 'Summary & Closure Letter', completed: !!complaint.health_hazard_evaluation }
  ];

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/complaints" style={{ color: '#9ca3af', fontSize: '0.85rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
          <ArrowLeft size={16} /> Back to Registry
        </Link>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.2rem' }}>
              <h1 className="page-title">{complaint.id}: {complaint.title}</h1>
              <RiskBadge riskLevel={complaint.risk_level} />
            </div>
            <p className="page-subtitle">
              Product: <strong>{complaint.product_name}</strong> | Type: <strong>{complaint.product_type}</strong> | Batch #: <code>{complaint.batch_number}</code>
            </p>
          </div>

          <button
            onClick={handleReanalyze}
            disabled={aiAnalyzing}
            className="btn btn-secondary"
            style={{ fontSize: '0.85rem' }}
          >
            <RefreshCw size={16} className={aiAnalyzing ? 'spin' : ''} />
            {aiAnalyzing ? 'Re-running LangGraph Pipeline...' : 'Re-run AI Analysis'}
          </button>
        </div>
      </div>

      {/* Regulatory 15-Day Alert Banner for Critical Safety Complaints */}
      {complaint.regulatory_escalation && (
        <div style={{
          background: 'rgba(239,68,68,0.15)', border: '1px solid #ef4444',
          borderRadius: '10px', padding: '0.85rem 1.25rem', marginBottom: '1.5rem',
          display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#fca5a5'
        }}>
          <ShieldAlert size={24} style={{ color: '#ef4444' }} />
          <div>
            <strong style={{ fontSize: '0.9rem', color: '#fff' }}>FDA 15-Day Field Alert Report (FAR) / HHE Escalation Mandatory</strong>
            <p style={{ fontSize: '0.8rem', marginTop: '0.1rem' }}>
              This critical safety defect has been flagged for regulatory escalation in accordance with 21 CFR 211.198 / ICH Q9 risk threshold.
            </p>
          </div>
        </div>
      )}

      {/* Animated Step Timeline */}
      <div className="glass-card" style={{ marginBottom: '1.75rem', padding: '1.25rem' }}>
        <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
          LangGraph Multi-Agent Workflow Execution Progression
        </h4>
        <div className="timeline-stepper">
          {steps.map((step, idx) => (
            <div key={idx} className={`step-item ${step.completed ? 'completed' : ''}`}>
              <div className="step-circle">
                {step.completed ? <CheckCircle2 size={18} /> : idx + 1}
              </div>
              <span className="step-label">{step.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', background: 'rgba(0,0,0,0.3)', padding: '0.25rem', borderRadius: '10px', width: 'fit-content' }}>
        {['all', 'completeness', 'rca', 'capa', 'summary'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '0.45rem 1rem', borderRadius: '8px', border: 'none',
              fontSize: '0.825rem', fontWeight: 700, cursor: 'pointer', textTransform: 'capitalize',
              background: activeTab === tab ? '#3b82f6' : 'transparent',
              color: activeTab === tab ? '#fff' : '#9ca3af'
            }}
          >
            {tab === 'all' ? 'Full Investigation Workspace' : tab}
          </button>
        ))}
      </div>

      {/* Main Content Layout */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Narrative Box */}
        <div className="glass-card">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f3f4f6', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <FileText size={18} style={{ color: '#3b82f6' }} /> Original Complaint Narrative & Text
          </h3>
          <p style={{ fontSize: '0.875rem', color: '#d1d5db', lineHeight: 1.6, background: 'rgba(0,0,0,0.3)', padding: '0.85rem', borderRadius: '8px' }}>
            {complaint.description}
          </p>
        </div>

        {/* AI Agent Widgets */}
        {(activeTab === 'all' || activeTab === 'completeness') && (
          <CompletenessWidget complaint={complaint} />
        )}

        {(activeTab === 'all' || activeTab === 'completeness') && (
          <DuplicateWidget complaint={complaint} />
        )}

        {(activeTab === 'all' || activeTab === 'rca') && (
          <RootCauseWidget complaint={complaint} />
        )}

        {(activeTab === 'all' || activeTab === 'capa') && (
          <CapaWidget complaint={complaint} />
        )}

        {(activeTab === 'all' || activeTab === 'summary') && (
          <SummaryWidget complaint={complaint} />
        )}
      </div>
    </div>
  );
};

export default ComplaintDetail;
