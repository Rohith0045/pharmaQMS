import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, PlusCircle, CheckSquare, Settings, Pill } from 'lucide-react';

export const Sidebar = () => {
  const navItems = [
    { path: '/', label: 'QMS Dashboard', icon: LayoutDashboard },
    { path: '/complaints', label: 'Complaint Registry', icon: FileText },
    { path: '/ingestion', label: 'AI Complaint Intake', icon: PlusCircle },
    { path: '/capa', label: 'CAPA Action Center', icon: CheckSquare },
  ];

  return (
    <aside className="sidebar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', padding: '0 0.5rem' }}>
        <div style={{
          width: '38px', height: '38px', borderRadius: '10px', flexShrink: 0,
          background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff'
        }}>
          <Pill size={22} />
        </div>
        <div style={{ minWidth: 0 }}>
          <h1 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>PharmaQMS</h1>
          <span style={{ fontSize: '0.675rem', color: '#3b82f6', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>AI Agent System</span>
        </div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
              style={({ isActive }) => ({
                justifyContent: 'flex-start',
                padding: '0.75rem 1rem',
                borderRadius: '10px',
                border: isActive ? 'none' : '1px solid transparent',
                background: isActive ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' : 'transparent',
                color: isActive ? '#fff' : '#9ca3af'
              })}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
        <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: '#f3f4f6', marginBottom: '0.4rem' }}>QMS Scope</h4>
        <div style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          <span>• API (Active Ingredients)</span>
          <span>• FDF (Finished Dosage Forms)</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
