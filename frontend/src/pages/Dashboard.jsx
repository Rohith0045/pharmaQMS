import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchComplaints } from '../store/complaintSlice';
import { Link } from 'react-router-dom';
import { RiskBadge } from '../components/RiskBadge';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';
import { FileText, AlertOctagon, CheckSquare, Layers, TrendingUp, PlusCircle } from 'lucide-react';
import axios from 'axios';

export const Dashboard = () => {
  const dispatch = useDispatch();
  const { items: complaints, loading } = useSelector((state) => state.complaints);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    const apiBase = window.location.hostname === 'localhost' ? 'http://localhost:8000/api' : '/api';
    dispatch(fetchComplaints());
    axios.get(`${apiBase}/analytics/overview`)
      .then((res) => setAnalytics(res.data))
      .catch((err) => console.error('Failed to load analytics', err));
  }, [dispatch]);

  const riskPieData = [
    { name: 'Critical', value: analytics?.critical_risk_count || 1, color: '#ef4444' },
    { name: 'Major', value: analytics?.major_risk_count || 2, color: '#f59e0b' },
    { name: 'Minor', value: analytics?.minor_risk_count || 1, color: '#10b981' }
  ];

  const typeData = [
    { name: 'API (Active Ingredients)', value: analytics?.api_count || 1, color: '#6366f1' },
    { name: 'FDF (Finished Dosage)', value: analytics?.fdf_count || 3, color: '#3b82f6' }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 className="page-title">Executive QMS Dashboard</h1>
          <p className="page-subtitle">AI-Powered Pharma Customer Complaint & CAPA Metrics (ICH Q9 / 21 CFR Part 211)</p>
        </div>
        <Link to="/ingestion" className="btn btn-primary">
          <PlusCircle size={18} /> Log & Intake New Complaint
        </Link>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(59,130,246,0.15)', padding: '0.85rem', borderRadius: '12px', color: '#3b82f6' }}>
            <FileText size={26} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 600 }}>Total Complaints</span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff' }}>{analytics?.total_complaints || complaints.length}</h2>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(239,68,68,0.15)', padding: '0.85rem', borderRadius: '12px', color: '#ef4444' }}>
            <AlertOctagon size={26} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 600 }}>Critical Safety Risks</span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fca5a5' }}>{analytics?.critical_risk_count || 1}</h2>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(245,158,11,0.15)', padding: '0.85rem', borderRadius: '12px', color: '#f59e0b' }}>
            <CheckSquare size={26} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 600 }}>Active Open CAPAs</span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fcd34d' }}>{analytics?.open_capas || 4}</h2>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(99,102,241,0.15)', padding: '0.85rem', borderRadius: '12px', color: '#a5b4fc' }}>
            <Layers size={26} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 600 }}>API vs FDF Split</span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff' }}>{analytics?.api_count || 1} API / {analytics?.fdf_count || 3} FDF</h2>
          </div>
        </div>
      </div>

      {/* Visual Analytics Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-card">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f3f4f6', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertOctagon size={18} style={{ color: '#ef4444' }} /> ICH Q9 Risk Category Distribution
          </h3>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={riskPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                  {riskPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', color: '#fff' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f3f4f6', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp size={18} style={{ color: '#3b82f6' }} /> Monthly Complaint Trends by Severity
          </h3>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={analytics?.monthly_trends || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', color: '#fff' }} />
                <Bar dataKey="Critical" fill="#ef4444" stackId="a" />
                <Bar dataKey="Major" fill="#f59e0b" stackId="a" />
                <Bar dataKey="Minor" fill="#10b981" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Complaints Table */}
      <div className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f3f4f6' }}>Recent Ingested Complaints</h3>
          <Link to="/complaints" style={{ color: '#3b82f6', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none' }}>
            View All Registry →
          </Link>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="custom-table">
            <thead>
              <tr>
                <th>Complaint ID</th>
                <th>Product & Type</th>
                <th>Batch #</th>
                <th>Risk Level</th>
                <th>Completeness</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {complaints.slice(0, 5).map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.id}</strong></td>
                  <td>
                    <div><strong>{c.product_name}</strong></div>
                    <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{c.product_type} ({c.dosage_form || 'N/A'})</span>
                  </td>
                  <td><code style={{ background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.4rem', borderRadius: '4px', fontSize: '0.8rem' }}>{c.batch_number}</code></td>
                  <td><RiskBadge riskLevel={c.risk_level} /></td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', width: '60px' }}>
                        <div style={{ width: `${c.completeness_score}%`, height: '100%', background: c.completeness_score >= 80 ? '#10b981' : '#f59e0b', borderRadius: '3px' }} />
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>{c.completeness_score}%</span>
                    </div>
                  </td>
                  <td><span className="badge-status under-investigation">{c.status}</span></td>
                  <td>
                    <Link to={`/complaints/${c.id}`} className="btn btn-secondary" style={{ padding: '0.3rem 0.7rem', fontSize: '0.775rem' }}>
                      Investigate
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
