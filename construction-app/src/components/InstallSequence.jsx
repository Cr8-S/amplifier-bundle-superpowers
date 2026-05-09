import './InstallSequence.css';

const TRADE_COLORS = {
  Structural: '#7C3AED',
  Civil: '#0891B2',
  MEP: '#D97706',
  Mechanical: '#D97706',
  Electrical: '#D97706',
  Plumbing: '#0891B2',
  GC: '#16A34A',
  'General Contractor': '#16A34A',
  Framing: '#92400E',
  Drywall: '#6B7280',
  Roofing: '#1E3A5F',
  Concrete: '#64748B',
  Specialty: '#DB2777',
};

function tradeColor(trade) {
  for (const [key, val] of Object.entries(TRADE_COLORS)) {
    if (trade?.toLowerCase().includes(key.toLowerCase())) return val;
  }
  return '#475569';
}

export default function InstallSequence({ steps }) {
  if (!steps.length) return <p className="empty-state">No installation sequence generated.</p>;

  const phases = [...new Set(steps.map(s => s.phase).filter(Boolean))];

  return (
    <div className="sequence">
      <div className="sequence-legend">
        {[...new Set(steps.map(s => s.trade))].slice(0, 8).map(trade => (
          <span key={trade} className="legend-item" style={{ borderColor: tradeColor(trade), color: tradeColor(trade) }}>
            {trade}
          </span>
        ))}
      </div>

      <div className="sequence-timeline">
        {steps.map((step, idx) => (
          <div key={idx} className="step-row">
            <div className="step-number">{step.step || idx + 1}</div>
            <div className="step-connector">
              {idx < steps.length - 1 && <div className="connector-line" />}
            </div>
            <div className="step-card">
              <div className="step-header">
                <div className="step-meta">
                  {step.phase && <span className="step-phase">{step.phase}</span>}
                  <span className="step-trade" style={{ background: tradeColor(step.trade) + '22', color: tradeColor(step.trade), borderColor: tradeColor(step.trade) + '44' }}>
                    {step.trade}
                  </span>
                  {step.inspectionRequired && (
                    <span className="step-inspection">🔍 Inspection Hold</span>
                  )}
                </div>
                {step.duration && <span className="step-duration">⏱ {step.duration}</span>}
              </div>
              <p className="step-activity">{step.activity}</p>
              {step.dependencies?.length > 0 && (
                <p className="step-deps">
                  <span>Requires:</span> Steps {step.dependencies.join(', ')}
                </p>
              )}
              {step.notes && <p className="step-notes">{step.notes}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
