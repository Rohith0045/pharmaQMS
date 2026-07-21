import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchComplaints, setFilter } from '../store/complaintSlice';
import { Link } from 'react-router-dom';
import { RiskBadge } from '../components/RiskBadge';
import { Search, Filter, PlusCircle, ArrowRight } from 'lucide-react';

export const ComplaintList = () => {
  const dispatch = useDispatch();
  const { items: complaints, loading, filters } = useSelector((state) => state.complaints);
  const [searchTerm, setSearchTerm] = useState(filters.search || '');

  useEffect(() => {
    dispatch(fetchComplaints(filters));
  }, [dispatch, filters]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    dispatch(setFilter({ search: value }));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 className="page-title">QMS Complaint Registry</h1>
          <p className="page-subtitle">Centralized Pharmaceutical Quality Complaint Database & AI Triage Records</p>
        </div>
        <Link to="/ingestion" className="btn btn-primary">
          <PlusCircle size={18} /> Ingest Complaint
        </Link>
      </div>

      {/* Filter Toolbar */}
      <div className="glass-card" style={{ marginBottom: '1.5rem', padding: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: '#6b7280' }} />
            <input
              type="text"
              placeholder="Search ID, Product, Batch #..."
              value={searchTerm}
              onChange={handleSearchChange}
              style={{
                width: '100%', padding: '0.6rem 0.6rem 0.6rem 2.3rem',
                borderRadius: '8px', background: 'rgba(0,0,0,0.4)',
                border: '1px solid rgba(255,255,255,0.12)', color: '#fff', fontSize: '0.875rem'
              }}
            />
          </div>

          <select
            value={filters.risk_level}
            onChange={(e) => dispatch(setFilter({ risk_level: e.target.value }))}
            style={{
              padding: '0.6rem', borderRadius: '8px', background: 'rgba(0,0,0,0.4)',
              border: '1px solid rgba(255,255,255,0.12)', color: '#fff', fontSize: '0.875rem'
            }}
          >
            <option value="">All Risk Levels (ICH Q9)</option>
            <option value="Critical">Critical (FDA 15-Day Alert)</option>
            <option value="Major">Major Risk</option>
            <option value="Minor">Minor Risk</option>
          </select>

          <select
            value={filters.product_type}
            onChange={(e) => dispatch(setFilter({ product_type: e.target.value }))}
            style={{
              padding: '0.6rem', borderRadius: '8px', background: 'rgba(0,0,0,0.4)',
              border: '1px solid rgba(255,255,255,0.12)', color: '#fff', fontSize: '0.875rem'
            }}
          >
            <option value="">All Product Types</option>
            <option value="API">API (Active Pharmaceutical Ingredient)</option>
            <option value="FDF">FDF (Finished Dosage Form)</option>
          </select>

          <select
            value={filters.status}
            onChange={(e) => dispatch(setFilter({ status: e.target.value }))}
            style={{
              padding: '0.6rem', borderRadius: '8px', background: 'rgba(0,0,0,0.4)',
              border: '1px solid rgba(255,255,255,0.12)', color: '#fff', fontSize: '0.875rem'
            }}
          >
            <option value="">All Workflow Statuses</option>
            <option value="Under Investigation">Under Investigation</option>
            <option value="Incomplete">Incomplete Data</option>
            <option value="CAPA Pending">CAPA Pending</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Registry Table */}
      <div className="glass-card">
        <div style={{ overflowX: 'auto' }}>
          <table className="custom-table">
            <thead>
              <tr>
                <th>Complaint ID</th>
                <th>Product & Dosage Form</th>
                <th>Product Type</th>
                <th>Batch #</th>
                <th>Risk Level</th>
                <th>Completeness</th>
                <th>Duplicate Check</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>Loading complaints...</td>
                </tr>
              ) : complaints.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>No complaints found matching filters.</td>
                </tr>
              ) : (
                complaints.map((c) => (
                  <tr key={c.id}>
                    <td><strong>{c.id}</strong></td>
                    <td>
                      <div><strong>{c.product_name}</strong></div>
                      <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{c.dosage_form || 'N/A'}</span>
                    </td>
                    <td>
                      <span style={{
                        padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700,
                        background: c.product_type === 'API' ? 'rgba(99,102,241,0.15)' : 'rgba(59,130,246,0.15)',
                        color: c.product_type === 'API' ? '#a5b4fc' : '#93c5fd'
                      }}>
                        {c.product_type}
                      </span>
                    </td>
                    <td><code style={{ background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.4rem', borderRadius: '4px', fontSize: '0.8rem' }}>{c.batch_number}</code></td>
                    <td><RiskBadge riskLevel={c.risk_level} /></td>
                    <td>
                      <span style={{ fontWeight: 700, color: c.completeness_score >= 80 ? '#6ee7b7' : '#fcd34d' }}>
                        {c.completeness_score}%
                      </span>
                    </td>
                    <td>
                      {c.is_duplicate ? (
                        <span style={{ color: '#f59e0b', fontSize: '0.775rem', fontWeight: 600 }}>⚠️ Duplicate ({c.duplicate_of_id})</span>
                      ) : (
                        <span style={{ color: '#6ee7b7', fontSize: '0.775rem' }}>✓ Unique</span>
                      )}
                    </td>
                    <td>
                      <Link to={`/complaints/${c.id}`} className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.775rem' }}>
                        Workspace <ArrowRight size={14} />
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

export default ComplaintList;
