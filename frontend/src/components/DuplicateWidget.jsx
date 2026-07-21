import React from 'react';
import { CopyCheck, AlertTriangle, ShieldCheck } from 'lucide-react';

export const DuplicateWidget = ({ complaint }) => {
  const isDup = complaint?.is_duplicate;
  const simScore = Math.round((complaint?.similarity_score || 0) * 100);
  const dupId = complaint?.duplicate_of_id;
  const rationale = complaint?.ai_full_payload?.duplicate_rationale || "No batch or defect similarity collision detected across historical QMS database.";

  return (
    <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
        <div style={{
          width: '38px', height: '38px', borderRadius: '10px',
          background: isDup ? 'rgba(245,158,11,0.15)' : 'rgba(16,185,129,0.15)',
          border: `1px solid ${isDup ? '#f59e0b' : '#10b981'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: isDup ? '#fcd34d' : '#6ee7b7'
        }}>
          {isDup ? <AlertTriangle size={20} /> : <ShieldCheck size={20} />}
        </div>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f3f4f6' }}>AI Duplicate Complaint Detector</h3>
          <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Semantic Batch & Defect Similarity Vector Match</p>
        </div>
      </div>

      <div style={{
        padding: '1rem', borderRadius: '10px',
        background: isDup ? 'rgba(245,158,11,0.1)' : 'rgba(255,255,255,0.03)',
        border: `1px solid ${isDup ? 'rgba(245,158,11,0.3)' : 'var(--border-color)'}`
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: isDup ? '#fcd34d' : '#6ee7b7' }}>
            {isDup ? `⚠️ Potential Duplicate Found (${simScore}% Match)` : `✓ Unique Complaint Verified (Similarity ${simScore}%)`}
          </span>
          {dupId && (
            <span style={{ fontSize: '0.775rem', padding: '0.2rem 0.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', color: '#9ca3af' }}>
              Matches Complaint ID: <strong>{dupId}</strong>
            </span>
          )}
        </div>
        <p style={{ fontSize: '0.825rem', color: '#d1d5db', lineHeight: 1.4 }}>
          {rationale}
        </p>
      </div>
    </div>
  );
};

export default DuplicateWidget;
