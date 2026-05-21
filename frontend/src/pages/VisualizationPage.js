import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { LineChart } from '../components/Charts';

export default function VisualizationPage({ context }) {
  const navigate = useNavigate();
  const rows = context.analysis?.rules || [];
  const labels = rows.map((row) => `${row.antecedents.join('-')}→${row.consequents.join('-')}`);

  return (
    <Layout>
      <div className="button-row">
        <button className="primary-btn" onClick={() => navigate('/visualization')}>Visualization</button>
        <button className="secondary-btn" onClick={() => navigate('/lift')}>Top N Rules Lift</button>
      </div>
      <div className="chart-grid">
        <LineChart labels={labels} values={rows.map((r) => r.confidence)} label="Support vs Confidence" />
        <LineChart labels={labels} values={rows.map((r) => r.lift)} label="Support vs Lift" />
        <LineChart labels={labels} values={rows.map((r) => r.leverage)} label="Support vs Leverage" />
        <LineChart labels={labels} values={rows.map((r) => (r.conviction === 'Infinity' ? 5 : r.conviction))} label="Support vs Conviction" />
        <LineChart labels={labels} values={rows.map((r) => r.lift)} label="Confidence vs Lift" />
        <LineChart labels={labels} values={rows.map((r) => r.leverage)} label="Confidence vs Leverage" />
        <LineChart labels={labels} values={rows.map((r) => (r.conviction === 'Infinity' ? 5 : r.conviction))} label="Confidence vs Conviction" />
      </div>
    </Layout>
  );
}
