import './ScopeGaps.css';

const SEVERITY_CONFIG = {
  Critical: { color: '#DC2626', bg: '#FEF2F2', border: '#FECACA', icon: '🚨' },
  High:     { color: '#D97706', bg: '#FFFBEB', border: '#FDE68A', icon: '⚠️' },
  Medium:   { color: '#2563EB', bg: '#EFF6FF', border: '#BFDBFE', icon: '📌' },
  Low:      { color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0', icon: 'ℹ️' },
};

function severity(s) {
  return SEVERITY_CONFIG[s] || SEVERITY_CONFIG['Low'];
}

const SEVERITY_ORDER = ['Critical', 'High', 'Medium', 'Low'];

export default function ScopeGaps({ gaps }) {
  if (!gaps.length) {
    return <p className="empty-state">No scope gaps identified.</p>;
  }

  const sorted = [...gaps].sort(
    (a, b) => SEVERITY_ORDER.indexOf(a.severity) - SEVERITY_ORDER.indexOf(b.severity)
  );

  const counts = SEVERITY_ORDER.reduce((acc, s) => {
    acc[s] = gaps.filter(g => g.severity === s).length;
    return acc;
  }, {});

  return (
    <div className="gaps">
      <div className="gaps-summary">
        {SEVERITY_ORDER.filter(s => counts[s] > 0).map(s => {
          const cfg = SEVERITY_CONFIG[s];
          return (
            <div key={s} className="gap-count-chip" style={{ background: cfg.bg, borderColor: cfg.border, color: cfg.color }}>
              <span>{cfg.icon}</span>
              <span>{counts[s]} {s}</span>
            </div>
          );
        })}
      </div>

      <div className="gap-list">
        {sorted.map((gap, i) => {
          const cfg = severity(gap.severity);
          return (
            <div key={i} className="gap-card" style={{ borderLeftColor: cfg.color }}>
              <div className="gap-header">
                <div className="gap-title">
                  <span className="gap-icon">{cfg.icon}</span>
                  <span className="gap-name">{gap.item}</span>
                  <span className="gap-severity" style={{ background: cfg.bg, color: cfg.color, borderColor: cfg.border }}>
                    {gap.severity}
                  </span>
                </div>
                {gap.tradeConflict && (
                  <span className="gap-trade-conflict">Trade Conflict: {gap.tradeConflict}</span>
                )}
              </div>
              <p className="gap-description">{gap.description}</p>
              {gap.recommendation && (
                <div className="gap-recommendation">
                  <span className="rec-label">Recommended Action</span>
                  <p>{gap.recommendation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
