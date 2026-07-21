import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Mail, Copy, Check } from 'lucide-react';

export const CompletenessWidget = ({ complaint }) => {
  const [copied, setCopied] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);

  const score = complaint?.completeness_score || 0;
  const missing = complaint?.missing_fields || [];
  const emailText = complaint?.clarification_email || '';

  const handleCopy = () => {
    navigator.clipboard.writeText(emailText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '42px', height: '42px', borderRadius: '10px',
            background: score >= 80 ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)',
            border: `1px solid ${score >= 80 ? '#10b981' : '#f59e0b'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: score >= 80 ? '#6ee7b7' : '#fcd34d', fontWeight: 800
          }}>
            {score}%
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f3f4f6' }}>AI Complaint Completeness Audit</h3>
            <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>21 CFR Part 211 / EU GMP Regulatory Ingestion Check</p>
          </div>
        </div>

        {missing.length > 0 && (
          <button className="btn btn-secondary" onClick={() => setShowEmailModal(true)}>
            <Mail size={16} />
            Generate Clarification Email
          </button>
        )}
      </div>

      <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '8px', padding: '1rem', marginBottom: '1rem' }}>
        <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.5rem' }}>Required QMS Information Checklist:</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.825rem', color: complaint?.batch_number ? '#6ee7b7' : '#fca5a5' }}>
            {complaint?.batch_number ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            Batch / Lot Number: <strong>{complaint?.batch_number || 'Missing'}</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.825rem', color: complaint?.expiry_date ? '#6ee7b7' : '#fca5a5' }}>
            {complaint?.expiry_date ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            Expiry Date: <strong>{complaint?.expiry_date || 'Missing'}</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.825rem', color: complaint?.complainant_name ? '#6ee7b7' : '#fca5a5' }}>
            {complaint?.complainant_name ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            Complainant Facility: <strong>{complaint?.complainant_name || 'Missing'}</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.825rem', color: complaint?.manufacturing_site ? '#6ee7b7' : '#fca5a5' }}>
            {complaint?.manufacturing_site ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            Manufacturing Site: <strong>{complaint?.manufacturing_site || 'Missing'}</strong>
          </div>
        </div>
      </div>

      {missing.length > 0 ? (
        <div style={{ padding: '0.75rem', borderRadius: '8px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#fca5a5', fontSize: '0.825rem' }}>
          <strong>Missing Regulatory Details ({missing.length}):</strong> {missing.join(', ')}
        </div>
      ) : (
        <div style={{ padding: '0.75rem', borderRadius: '8px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', color: '#6ee7b7', fontSize: '0.825rem' }}>
          ✓ Complaint passed 100% regulatory completeness check. Ready for full investigation and CAPA workflow.
        </div>
      )}

      {/* Modal for Clarification Email */}
      {showEmailModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 100,
          backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(6px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
        }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '650px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f3f4f6' }}>AI Customer Clarification Email</h3>
              <button className="btn btn-secondary" onClick={() => setShowEmailModal(false)}>Close</button>
            </div>
            <textarea
              readOnly
              rows={12}
              value={emailText}
              style={{
                width: '100%', padding: '1rem', borderRadius: '8px', background: 'rgba(0,0,0,0.5)',
                border: '1px solid rgba(255,255,255,0.15)', color: '#e5e7eb', fontFamily: 'monospace', fontSize: '0.85rem'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem', gap: '0.75rem' }}>
              <button className="btn btn-primary" onClick={handleCopy}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied to Clipboard' : 'Copy Email Content'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompletenessWidget;
