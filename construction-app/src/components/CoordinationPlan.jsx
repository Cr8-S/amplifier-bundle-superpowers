import './CoordinationPlan.css';

export default function CoordinationPlan({ plan }) {
  if (!plan.length) return <p className="empty-state">No coordination plan generated.</p>;

  const holdPoints = plan.filter(p => p.holdPoint);
  const milestones = plan.filter(p => !p.holdPoint);

  return (
    <div className="coord-plan">
      {holdPoints.length > 0 && (
        <div className="panel-section">
          <h3>🛑 Inspection Hold Points</h3>
          <div className="milestone-list">
            {holdPoints.map((item, i) => <MilestoneCard key={i} item={item} isHold />)}
          </div>
        </div>
      )}
      <div className="panel-section">
        <h3>📌 Coordination Milestones</h3>
        <div className="milestone-list">
          {milestones.map((item, i) => <MilestoneCard key={i} item={item} />)}
        </div>
      </div>
    </div>
  );
}

function MilestoneCard({ item, isHold }) {
  return (
    <div className={`milestone-card ${isHold ? 'hold-point' : ''}`}>
      <div className="milestone-header">
        <span className="milestone-name">{item.milestone}</span>
        <span className="milestone-timing">{item.timing}</span>
      </div>
      <div className="milestone-trades">
        <span className="trade-pill">{item.trade1}</span>
        {item.trade2 && (
          <>
            <span className="trade-arrow">↔</span>
            <span className="trade-pill">{item.trade2}</span>
          </>
        )}
      </div>
      <p className="milestone-action">{item.action}</p>
      {item.submittalRequired && (
        <div className="submittal-note">
          <span>📄 Submittal Required:</span> {item.submittalRequired}
        </div>
      )}
    </div>
  );
}
