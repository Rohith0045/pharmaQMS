import React from 'react';
import { AlertOctagon, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const RiskBadge = ({ riskLevel }) => {
  const level = (riskLevel || 'Minor').toLowerCase();
  
  if (level === 'critical') {
    return (
      <span className="badge-risk critical">
        <AlertOctagon size={14} />
        Critical Risk (FDA 15-Day Alert)
      </span>
    );
  }
  if (level === 'major') {
    return (
      <span className="badge-risk major">
        <AlertTriangle size={14} />
        Major Risk
      </span>
    );
  }
  return (
    <span className="badge-risk minor">
      <CheckCircle2 size={14} />
      Minor Risk
    </span>
  );
};

export default RiskBadge;
