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

export default function LeveragePage({ context }) {
  const navigate = useNavigate();
  const topLeverage = context.analysis?.topLeverage || [];
  const leverageAbovePointFive = context.analysis?.topLeverageGreaterThanPointFive || [];

  return (
    <Layout>
      <div className="button-row three">
        <button className="primary-btn">Rules In Leverage</button>
        <button className="secondary-btn">Greater0.05</button>
        <button className="secondary-btn" onClick={() => navigate('/conviction')}>Top N Rules Conviction</button>
      </div>

      <div className="split-grid leverage-section">
        <div>
          <h3>Rules In Leverage</h3>
          <DataTable columns={columns} rows={topLeverage} />
        </div>
        <div>
          <h3>Leverage Greater Than 0.05</h3>
          <DataTable columns={columns} rows={leverageAbovePointFive} />
        </div>
      </div>

      <div className="chart-grid leverage-charts">
        <BarChart
          labels={topLeverage.map((row) => row.sno)}
          values={topLeverage.map((row) => row.leverage)}
          label="Top N Rules Leverage"
        />
        <BarChart
          labels={leverageAbovePointFive.map((row) => row.sno)}
          values={leverageAbovePointFive.map((row) => row.leverage)}
          label="Leverage Greater Than 0.05"
        />
      </div>
    </Layout>
  );
}
