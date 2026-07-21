import React from 'react';
import { CheckSquare, ShieldAlert, Zap, RotateCcw, CalendarCheck } from 'lucide-react';

export const CapaWidget = ({ complaint }) => {
  const payload = complaint?.ai_full_payload || {};
  const capas = complaint?.capas || [];
  const primaryCapa = capas[0] || {};

  const imm = primaryCapa.immediate_action || payload.immediate_action || "Quarantine affected lot and place inventory on QA hold.";
  const rc = primaryCapa.root_cause || payload.root_cause_capa || complaint?.root_cause_summary;
  const ca = primaryCapa.corrective_action || payload.corrective_action || "Perform equipment recalibration and inspect batch retention samples.";
  const pa = primaryCapa.preventive_action || payload.preventive_action || "Update SOP calibration frequency and automate maintenance alerts.";
  const eff = primaryCapa.effectiveness_check_plan || payload.effectiveness_check_plan || "Verify 3 consecutive production batches at 30, 60, and 90 day milestones.";

  return (
    <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '38px', height: '38px', borderRadius: '10px',
            background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6ee7b7'
          }}>
            <CheckSquare size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f3f4f6' }}>AI CAPA Recommendation Plan</h3>
            <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Corrective & Preventive Action Plan (21 CFR 211.192)</p>
          </div>
        </div>

        <span className="badge-status capa-pending">
          Status: {primaryCapa.status || 'Draft Plan'}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', padding: '0.85rem', borderRadius: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 700, color: '#fca5a5', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
            <ShieldAlert size={15} /> Immediate Containment Action
          </div>
          <p style={{ fontSize: '0.85rem', color: '#f3f4f6' }}>{imm}</p>
        </div>

        <div style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', padding: '0.85rem', borderRadius: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 700, color: '#60a5fa', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
            <Zap size={15} /> Corrective Action (Fix Current Issue)
          </div>
          <p style={{ fontSize: '0.85rem', color: '#f3f4f6' }}>{ca}</p>
        </div>

        <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', padding: '0.85rem', borderRadius: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 700, color: '#6ee7b7', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
            <RotateCcw size={15} /> Preventive Action (Prevent Recurrence)
          </div>
          <p style={{ fontSize: '0.85rem', color: '#f3f4f6' }}>{pa}</p>
        </div>

        <div style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', padding: '0.85rem', borderRadius: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 700, color: '#fcd34d', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
            <CalendarCheck size={15} /> Effectiveness Verification Plan
          </div>
          <p style={{ fontSize: '0.85rem', color: '#f3f4f6' }}>{eff}</p>
        </div>
      </div>
    </div>
  );
};

export default CapaWidget;
