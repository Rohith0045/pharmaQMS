import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setGroqApiKey, setShowKeyModal } from '../store/uiSlice';
import { Key, CheckCircle, AlertCircle, Cpu, X } from 'lucide-react';
import axios from 'axios';

export const GroqModal = () => {
  const dispatch = useDispatch();
  const { groqApiKey, showKeyModal } = useSelector((state) => state.ui);
  const [inputKey, setInputKey] = useState(groqApiKey);
  const [validating, setValidating] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  if (!showKeyModal) return null;

  const handleSave = async () => {
    if (!inputKey.trim()) {
      dispatch(setGroqApiKey(''));
      setStatusMsg({ type: 'info', text: 'API Key cleared. System running in pre-loaded fallback mode.' });
      setTimeout(() => dispatch(setShowKeyModal(false)), 1200);
      return;
    }

    setValidating(true);
    setStatusMsg(null);
    try {
      const apiBase = window.location.hostname === 'localhost' ? 'http://localhost:8000/api' : '/api';
      const res = await axios.post(
        `${apiBase}/health/validate-groq-key`,
        {},
        { headers: { 'X-Groq-Api-Key': inputKey.trim() } }
      );
      if (res.data.valid) {
        dispatch(setGroqApiKey(inputKey.trim()));
        setStatusMsg({ type: 'success', text: 'Groq API Key validated! (gemma2-9b-it connected)' });
        setTimeout(() => dispatch(setShowKeyModal(false)), 1200);
      } else {
        setStatusMsg({ type: 'error', text: res.data.message || 'Key validation failed.' });
      }
    } catch (e) {
      setStatusMsg({ type: 'error', text: 'Could not connect to backend server.' });
    } finally {
      setValidating(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      backgroundColor: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
    }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '500px', position: 'relative' }}>
        <button
          onClick={() => dispatch(setShowKeyModal(false))}
          style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(59,130,246,0.15)', padding: '0.6rem', borderRadius: '10px', color: '#3b82f6' }}>
            <Cpu size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f3f4f6' }}>Groq LLM Configuration</h3>
            <p style={{ fontSize: '0.825rem', color: '#9ca3af' }}>Supports <code style={{ color: '#60a5fa' }}>gemma2-9b-it</code> & <code style={{ color: '#60a5fa' }}>llama-3.3-70b-versatile</code></p>
          </div>
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.5rem' }}>
            Groq API Key
          </label>
          <div style={{ position: 'relative' }}>
            <Key size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: '#6b7280' }} />
            <input
              type="password"
              placeholder="gsk_..."
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              style={{
                width: '100%', padding: '0.65rem 0.65rem 0.65rem 2.4rem',
                borderRadius: '8px', background: 'rgba(0,0,0,0.4)',
                border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.9rem'
              }}
            />
          </div>
          <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.4rem' }}>
            If left blank, the system automatically uses pre-configured LangGraph intelligent state rules.
          </p>
        </div>

        {statusMsg && (
          <div style={{
            padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.85rem',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            background: statusMsg.type === 'success' ? 'rgba(16,185,129,0.15)' : statusMsg.type === 'error' ? 'rgba(239,68,68,0.15)' : 'rgba(59,130,246,0.15)',
            border: `1px solid ${statusMsg.type === 'success' ? '#10b981' : statusMsg.type === 'error' ? '#ef4444' : '#3b82f6'}`,
            color: statusMsg.type === 'success' ? '#6ee7b7' : statusMsg.type === 'error' ? '#fca5a5' : '#93c5fd'
          }}>
            {statusMsg.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
            {statusMsg.text}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button className="btn btn-secondary" onClick={() => dispatch(setShowKeyModal(false))}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSave} disabled={validating}>
            {validating ? 'Validating...' : 'Save & Connect'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GroqModal;
