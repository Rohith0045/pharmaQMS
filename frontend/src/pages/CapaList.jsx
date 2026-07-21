import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCapas, updateCapaStatus } from '../store/capaSlice';
import { Link } from 'react-router-dom';
import { CheckSquare, ArrowRight, ShieldCheck, Clock } from 'lucide-react';

export const CapaList = () => {
  const dispatch = useDispatch();
  const { items: capas, loading } = useSelector((state) => state.capa);

  useEffect(() => {
    dispatch(fetchCapas());
  }, [dispatch]);

  const handleStatusChange = (capa, newStatus) => {
    dispatch(updateCapaStatus({ id: capa.id, capaData: { ...capa, status: newStatus } }));
  };

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 className="page-title">Enterprise CAPA Action Tracker</h1>
        <p className="page-subtitle">Corrective & Preventive Action Workflow Management (21 CFR Part 211.192)</p>
      </div>

      <div className="glass-card">
        <div style={{ overflowX: 'auto' }}>
          <table className="custom-table">
            <thead>
              <tr>
                <th>CAPA ID</th>
                <th>Associated Complaint</th>
                <th>CAPA Title</th>
                <th>Assigned Lead</th>
                <th>Status</th>
                <th>Target Timeline</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>Loading CAPA records...</td>
                </tr>
              ) : capas.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>No active CAPAs found.</td>
                </tr>
              ) : (
                capas.map((c) => (
                  <tr key={c.id}>
                    <td><strong>{c.id}</strong></td>
                    <td>
                      <Link to={`/complaints/${c.complaint_id}`} style={{ color: '#3b82f6', textDecoration: 'none', fontWeight: 600 }}>
                        {c.complaint_id}
                      </Link>
                    </td>
                    <td>
                      <div><strong>{c.title}</strong></div>
                      <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{c.preventive_action ? c.preventive_action.slice(0, 75) + '...' : ''}</span>
                    </td>
                    <td>{c.assigned_to || 'QA Assurance Lead'}</td>
                    <td>
                      <select
                        value={c.status}
                        onChange={(e) => handleStatusChange(c, e.target.value)}
                        style={{
                          padding: '0.3rem 0.5rem', borderRadius: '6px', background: 'rgba(0,0,0,0.4)',
                          border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.8rem'
                        }}
                      >
                        <option value="Draft">Draft</option>
                        <option value="Open">Open / In Progress</option>
                        <option value="Verification">Effectiveness Verification</option>
                        <option value="Closed">Closed / Verified</option>
                      </select>
                    </td>
                    <td>
                      <span style={{ fontSize: '0.8rem', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Clock size={14} /> 30-60 Day Review
                      </span>
                    </td>
                    <td>
                      <Link to={`/complaints/${c.complaint_id}`} className="btn btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}>
                        View Complaint <ArrowRight size={12} />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CapaList;
