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

export default function LiftPage({ context }) {
  const navigate = useNavigate();
  const topLift = context.analysis?.topLift || [];
  const liftGreaterThanOne = context.analysis?.topLiftGreaterThanOne || [];

  return (
    <Layout>
      <div className="button-row three">
        <button className="primary-btn">Rules In Lift</button>
        <button className="secondary-btn">Greater1</button>
        <button className="secondary-btn" onClick={() => navigate('/leverage')}>Top N Rules Leverage</button>
      </div>

      <div className="split-grid leverage-section">
        <div>
          <h3>Rules In Lift</h3>
          <DataTable columns={columns} rows={topLift} />
        </div>
        <div>
          <h3>Lift Greater Than 1</h3>
          <DataTable columns={columns} rows={liftGreaterThanOne} />
        </div>
      </div>

      <div className="chart-grid leverage-charts">
        <BarChart
          labels={topLift.map((row) => row.sno)}
          values={topLift.map((row) => row.lift)}
          label="Top N Rules Lift"
        />
        <BarChart
          labels={liftGreaterThanOne.map((row) => row.sno)}
          values={liftGreaterThanOne.map((row) => row.lift)}
          label="Lift Greater Than 1"
        />
      </div>
    </Layout>
  );
}
