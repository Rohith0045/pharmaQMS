import React, { useState } from 'react';
import { GitBranch, ListFilter, HelpCircle, Layers } from 'lucide-react';

export const RootCauseWidget = ({ complaint }) => {
  const [activeTab, setActiveTab] = useState('five_why');
  
  const category = complaint?.root_cause_category || 'Equipment & Process Engineering';
  const summary = complaint?.root_cause_summary || 'Root cause investigation under active QA analysis.';
  const fiveWhy = complaint?.five_why_analysis || [];
  const fishbone = complaint?.fishbone_analysis || {};

  return (
    <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '38px', height: '38px', borderRadius: '10px',
            background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a5b4fc'
          }}>
            <GitBranch size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f3f4f6' }}>AI Root Cause Recommendation Engine (RCA)</h3>
            <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Pharma Manufacturing 5-Why & Ishikawa Fishbone Analysis</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.4rem', background: 'rgba(0,0,0,0.3)', padding: '0.2rem', borderRadius: '8px' }}>
          <button
            onClick={() => setActiveTab('five_why')}
            style={{
              padding: '0.35rem 0.8rem', borderRadius: '6px', border: 'none',
              fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
              background: activeTab === 'five_why' ? '#3b82f6' : 'transparent',
              color: activeTab === 'five_why' ? '#fff' : '#9ca3af'
            }}
          >
            5-Why Analysis
          </button>
          <button
            onClick={() => setActiveTab('fishbone')}
            style={{
              padding: '0.35rem 0.8rem', borderRadius: '6px', border: 'none',
              fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
              background: activeTab === 'fishbone' ? '#3b82f6' : 'transparent',
              color: activeTab === 'fishbone' ? '#fff' : '#9ca3af'
            }}
          >
            Ishikawa Fishbone
          </button>
        </div>
      </div>

      <div style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', padding: '0.85rem', borderRadius: '8px', marginBottom: '1.25rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#60a5fa', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          RCA Category: {category}
        </span>
        <p style={{ fontSize: '0.875rem', color: '#f3f4f6', marginTop: '0.2rem', fontWeight: 500 }}>
          {summary}
        </p>
      </div>

      {activeTab === 'five_why' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {fiveWhy.map((item, idx) => (
            <div key={idx} style={{
              display: 'flex', alignItems: 'flex-start', gap: '0.75rem',
              padding: '0.75rem 1rem', borderRadius: '8px',
              background: idx === 4 ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.02)',
              border: idx === 4 ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(255,255,255,0.05)'
            }}>
              <div style={{
                minWidth: '28px', height: '28px', borderRadius: '50%',
                background: idx === 4 ? '#10b981' : 'rgba(255,255,255,0.1)',
                color: '#fff', fontSize: '0.75rem', fontWeight: 800,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {idx + 1}
              </div>
              <div style={{ fontSize: '0.85rem', color: idx === 4 ? '#6ee7b7' : '#d1d5db', lineHeight: 1.4 }}>
                {item}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.85rem' }}>
          {Object.entries(fishbone).map(([key, list]) => (
            <div key={key} style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '0.85rem' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#3b82f6', textTransform: 'uppercase', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Layers size={14} /> {key} Factors
              </div>
              <ul style={{ listStyle: 'disc inside', fontSize: '0.8rem', color: '#d1d5db' }}>
                {Array.isArray(list) ? list.map((f, i) => <li key={i} style={{ marginBottom: '0.2rem' }}>{f}</li>) : <li>Standard operating factor</li>}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RootCauseWidget;
