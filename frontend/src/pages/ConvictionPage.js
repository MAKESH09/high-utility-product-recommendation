import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import DataTable from '../components/DataTable';
import { BarChart } from '../components/Charts';

const columns = [
  { key: 'sno', label: 'SNO' },
  { key: 'antecedents', label: 'ANTECEDENTS' },
  { key: 'consequents', label: 'CONSEQUENTS' },
  { key: 'antecedentSupport', label: 'ANTECEDENT SUPPORT' },
  { key: 'consequentSupport', label: 'CONSEQUENT SUPPORT' },
  { key: 'support', label: 'SUPPORT' },
  { key: 'confidence', label: 'CONFIDENCE' },
  { key: 'lift', label: 'LIFT' },
  { key: 'leverage', label: 'LEVERAGE' },
  { key: 'conviction', label: 'CONVICTION' }
];

export default function ConvictionPage({ context }) {
  const navigate = useNavigate();
  const topConviction = context.analysis?.topConviction || [];
  const convictionGreaterThanOne = context.analysis?.topConvictionGreaterThanOne || [];
  const convictionChartValues = (rows) => rows.map((row) => row.conviction === 'Infinity' ? 5 : row.conviction);

  return (
    <Layout>
      <div className="button-row three">
        <button className="primary-btn">Rules In Conviction</button>
        <button className="secondary-btn">Greater1</button>
        <button className="secondary-btn" onClick={() => navigate('/optimize')}>Optimize</button>
      </div>

      <div className="split-grid leverage-section">
        <div>
          <h3>Rules In Conviction</h3>
          <DataTable columns={columns} rows={topConviction} />
        </div>
        <div>
          <h3>Conviction Greater Than 1</h3>
          <DataTable columns={columns} rows={convictionGreaterThanOne} />
        </div>
      </div>

      <div className="chart-grid leverage-charts">
        <BarChart
          labels={topConviction.map((row) => row.sno)}
          values={convictionChartValues(topConviction)}
          label="Top N Rules Conviction"
        />
        <BarChart
          labels={convictionGreaterThanOne.map((row) => row.sno)}
          values={convictionChartValues(convictionGreaterThanOne)}
          label="Conviction Greater Than 1"
        />
      </div>
    </Layout>
  );
}
