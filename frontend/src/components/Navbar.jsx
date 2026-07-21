import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setShowKeyModal } from '../store/uiSlice';
import { Key, ShieldCheck, Cpu, Bell, Activity } from 'lucide-react';

export const Navbar = () => {
  const dispatch = useDispatch();
  const { groqApiKey } = useSelector((state) => state.ui);

  return (
    <header style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '1rem 2rem', borderBottom: '1px solid var(--border-color)',
      background: 'rgba(11, 15, 25, 0.8)', backdropFilter: 'blur(10px)',
      position: 'sticky', top: 0, zIndex: 40
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)',
          padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.775rem', color: '#6ee7b7', fontWeight: 600
        }}>
          <ShieldCheck size={14} />
          21 CFR Part 211 / EU GMP Compliant
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.4rem',
          background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)',
          padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.775rem', color: '#a5b4fc', fontWeight: 600
        }}>
          <Activity size={14} />
          LangGraph Agent Engine Online
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={() => dispatch(setShowKeyModal(true))}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.45rem 0.9rem', borderRadius: '8px',
            background: groqApiKey ? 'rgba(16,185,129,0.15)' : 'rgba(59,130,246,0.15)',
            border: `1px solid ${groqApiKey ? 'rgba(16,185,129,0.4)' : 'rgba(59,130,246,0.4)'}`,
            color: groqApiKey ? '#6ee7b7' : '#93c5fd', fontSize: '0.825rem', fontWeight: 600, cursor: 'pointer'
          }}
        >
          <Cpu size={15} />
          {groqApiKey ? 'Groq Connected (gemma2-9b-it)' : 'Configure Groq API Key'}
        </button>

        <div style={{
          width: '36px', height: '36px', borderRadius: '50%',
          background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: '0.85rem', color: '#fff'
        }}>
          QA
        </div>
      </div>
    </header>
  );
};

export default Navbar;
