import './StatusBadge.css';

const presets = {
  'Active':       { bg: '#dcfce7', color: '#16a34a' },
  'Under Review': { bg: '#fef9c3', color: '#a16207' },
  'Approved':     { bg: '#dcfce7', color: '#16a34a' },
  'Rejected':     { bg: '#fee2e2', color: '#dc2626' },
  'Processing':   { bg: '#e0e7ff', color: '#4338ca' },
  'Pending':      { bg: '#ffedd5', color: '#c2410c' },
};

export default function StatusBadge({ status }) {
  const style = presets[status] || { bg: '#f1f5f9', color: '#64748b' };
  return (
    <span
      className="status-badge"
      style={{ background: style.bg, color: style.color }}
    >
      {status}
    </span>
  );
}
