import { useState } from 'react';
import InstallSequence from './InstallSequence.jsx';
import ScopeGaps from './ScopeGaps.jsx';
import CoordinationPlan from './CoordinationPlan.jsx';
import './AnalysisResults.css';

const TABS = [
  { id: 'sequence', label: '📋 Installation Sequence' },
  { id: 'gaps', label: '⚠️ Scope Gaps' },
  { id: 'coordination', label: '🤝 Coordination Plan' },
  { id: 'schedule', label: '⏱️ Schedule & Lead Times' },
];

export default function AnalysisResults({ analysis, filename }) {
  const [activeTab, setActiveTab] = useState('sequence');

  if (analysis.rawText) {
    return (
      <div className="results-raw">
        <h2>Analysis Results</h2>
        <pre>{analysis.rawText}</pre>
      </div>
    );
  }

  const gapCounts = {
    Critical: analysis.scopeGaps?.filter(g => g.severity === 'Critical').length || 0,
    High: analysis.scopeGaps?.filter(g => g.severity === 'High').length || 0,
  };

  return (
    <div className="results">
      {/* Summary bar */}
      <div className="summary-bar">
        <div className="summary-left">
          <div>
            <span className="summary-label">Detail Type</span>
            <span className="summary-value">{analysis.detailType || 'Construction Detail'}</span>
          </div>
          <div>
            <span className="summary-label">File</span>
            <span className="summary-value file-name">{filename}</span>
          </div>
          <div>
            <span className="summary-label">Trades</span>
            <span className="summary-value">{analysis.tradesInvolved?.join(', ') || '—'}</span>
          </div>
        </div>
        <div className="summary-right">
          {gapCounts.Critical > 0 && (
            <span className="badge badge-critical">{gapCounts.Critical} Critical Gap{gapCounts.Critical > 1 ? 's' : ''}</span>
          )}
          {gapCounts.High > 0 && (
            <span className="badge badge-high">{gapCounts.High} High Gap{gapCounts.High > 1 ? 's' : ''}</span>
          )}
          <span className="badge badge-steps">{analysis.installationSequence?.length || 0} Steps</span>
        </div>
      </div>

      {/* Overview */}
      {analysis.summary && (
        <div className="overview-card">
          <p>{analysis.summary}</p>
        </div>
      )}

      {/* Tabs */}
      <div className="tabs">
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {activeTab === 'sequence' && <InstallSequence steps={analysis.installationSequence || []} />}
        {activeTab === 'gaps' && <ScopeGaps gaps={analysis.scopeGaps || []} />}
        {activeTab === 'coordination' && <CoordinationPlan plan={analysis.coordinationPlan || []} />}
        {activeTab === 'schedule' && (
          <SchedulePanel
            leadItems={analysis.leadTimeItems || []}
            notes={analysis.scheduleNotes || []}
          />
        )}
      </div>
    </div>
  );
}

function SchedulePanel({ leadItems, notes }) {
  return (
    <div className="schedule-panel">
      {leadItems.length > 0 && (
        <div className="panel-section">
          <h3>Lead Time Items</h3>
          <table className="lead-table">
            <thead>
              <tr><th>Item</th><th>Lead Time</th><th>Trade</th></tr>
            </thead>
            <tbody>
              {leadItems.map((item, i) => (
                <tr key={i}>
                  <td>{item.item}</td>
                  <td><span className="lead-time">{item.estimatedLeadTime}</span></td>
                  <td>{item.trade}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {notes.length > 0 && (
        <div className="panel-section">
          <h3>Schedule Notes</h3>
          <ul className="schedule-notes">
            {notes.map((note, i) => (
              <li key={i}>{note}</li>
            ))}
          </ul>
        </div>
      )}
      {leadItems.length === 0 && notes.length === 0 && (
        <p className="empty-state">No lead time items or schedule notes identified.</p>
      )}
    </div>
  );
}
