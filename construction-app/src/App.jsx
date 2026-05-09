import { useState } from 'react';
import UploadZone from './components/UploadZone.jsx';
import AnalysisResults from './components/AnalysisResults.jsx';
import './App.css';

export default function App() {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filename, setFilename] = useState(null);

  async function handleUpload(file) {
    setLoading(true);
    setError(null);
    setAnalysis(null);
    setFilename(file.name);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/analyze', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Analysis failed');
      setAnalysis(data.analysis);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setAnalysis(null);
    setError(null);
    setFilename(null);
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="header-icon">🏗️</span>
            <div>
              <h1 className="header-title">Construction Detail Analyzer</h1>
              <p className="header-sub">Scope gap detection · Installation sequencing · Trade coordination</p>
            </div>
          </div>
          {analysis && (
            <button className="btn-outline" onClick={handleReset}>
              ← Analyze Another
            </button>
          )}
        </div>
      </header>

      <main className="main">
        {!analysis && !loading && (
          <div className="upload-page">
            <div className="upload-intro">
              <h2>Upload a Construction Detail</h2>
              <p>
                Upload a detail section, wall section, connection detail, or any construction drawing.
                The analyzer will identify scope gaps, generate an installation sequence, and produce
                a trade coordination plan.
              </p>
              <ul className="feature-list">
                <li>📋 Step-by-step installation sequence with trade assignments</li>
                <li>⚠️ Scope gap detection with severity ratings</li>
                <li>🤝 Trade coordination milestones and hold points</li>
                <li>⏱️ Lead time items and schedule notes</li>
              </ul>
            </div>
            <UploadZone onUpload={handleUpload} />
            {error && (
              <div className="error-box">
                <strong>Error:</strong> {error}
              </div>
            )}
          </div>
        )}

        {loading && (
          <div className="loading-page">
            <div className="spinner" />
            <h2>Analyzing Detail...</h2>
            <p>Identifying trades, sequencing installation steps, and detecting scope gaps in <strong>{filename}</strong></p>
          </div>
        )}

        {analysis && !loading && (
          <AnalysisResults analysis={analysis} filename={filename} />
        )}
      </main>
    </div>
  );
}
