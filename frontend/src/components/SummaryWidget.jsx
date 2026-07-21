import React, { useState } from 'react';
import { FileCheck, Download, Mail, Copy, Check } from 'lucide-react';

export const SummaryWidget = ({ complaint }) => {
  const [activeTab, setActiveTab] = useState('hhe');
  const [copied, setCopied] = useState(false);

  const hhe = complaint?.health_hazard_evaluation || 'Health Hazard Evaluation (HHE) Report under QA review.';
  const letter = complaint?.customer_response_letter || 'Formal customer response letter draft pending final QA signature.';

  const handleCopy = () => {
    const textToCopy = activeTab === 'hhe' ? hhe : letter;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '38px', height: '38px', borderRadius: '10px',
            background: 'rgba(6,182,212,0.15)', border: '1px solid rgba(6,182,212,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#67e8f9'
          }}>
            <FileCheck size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f3f4f6' }}>AI Regulatory Summary & Response Generator</h3>
            <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Health Hazard Evaluation (HHE) & Customer Response Letter</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <div style={{ display: 'flex', gap: '0.3rem', background: 'rgba(0,0,0,0.3)', padding: '0.2rem', borderRadius: '8px' }}>
            <button
              onClick={() => setActiveTab('hhe')}
              style={{
                padding: '0.35rem 0.8rem', borderRadius: '6px', border: 'none',
                fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
                background: activeTab === 'hhe' ? '#06b6d4' : 'transparent',
                color: activeTab === 'hhe' ? '#fff' : '#9ca3af'
              }}
            >
              HHE Summary
            </button>
            <button
              onClick={() => setActiveTab('letter')}
              style={{
                padding: '0.35rem 0.8rem', borderRadius: '6px', border: 'none',
                fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
                background: activeTab === 'letter' ? '#06b6d4' : 'transparent',
                color: activeTab === 'letter' ? '#fff' : '#9ca3af'
              }}
            >
              Customer Response Letter
            </button>
          </div>

          <button className="btn btn-secondary" onClick={handleCopy}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      <div style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border-color)', borderRadius: '10px', padding: '1.25rem' }}>
        <pre style={{
          fontFamily: 'Inter, monospace', fontSize: '0.85rem', color: '#e5e7eb',
          whiteSpace: 'pre-wrap', lineHeight: 1.6
        }}>
          {activeTab === 'hhe' ? hhe : letter}
        </pre>
      </div>
    </div>
  );
};

export default SummaryWidget;
