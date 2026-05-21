import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

function parseCsv(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.split(',').map((cell) => cell.trim()).filter(Boolean))
    .filter((row) => row.length);
}

export default function UploadPage({ context }) {
  const navigate = useNavigate();
  const { user, csvText, setCsvText, setTransactions, minSupport, setMinSupport, topN, setTopN } = context;
  const [selectedText, setSelectedText] = useState('');

  const onChooseFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setSelectedText(String(reader.result || ''));
    reader.readAsText(file);
  };

  const onUpload = () => {
    setCsvText(selectedText);
    setTransactions(parseCsv(selectedText));
  };

  return (
    <Layout>
      <div className="info-grid compact">
        <div><strong>USERNAME:</strong> {user?.username}</div>
        <div><strong>USERID:</strong> {user?.userid}</div>
      </div>
      <label className="field-label">CSV FILE</label>
      <input type="file" accept=".csv" onChange={onChooseFile} />
      <div className="settings-row">
        <div>
          <label className="field-label">MIN SUPPORT</label>
          <input type="number" step="0.1" min="0.1" max="1" value={minSupport} onChange={(e) => setMinSupport(e.target.value)} />
        </div>
        <div>
          <label className="field-label">TOP N</label>
          <input type="number" min="1" value={topN} onChange={(e) => setTopN(e.target.value)} />
        </div>
      </div>
      <textarea rows="8" value={csvText} readOnly placeholder="CSV content will be shown only after clicking upload." />
      <div className="button-row">
        <button className="primary-btn" onClick={onUpload}>Upload</button>
        <button className="secondary-btn" onClick={() => navigate('/support')} disabled={!csvText && !selectedText}>Support</button>
      </div>
    </Layout>
  );
}
