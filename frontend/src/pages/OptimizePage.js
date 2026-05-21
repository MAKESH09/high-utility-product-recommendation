import React from 'react';
import Layout from '../components/Layout';
import { BarChart } from '../components/Charts';

export default function OptimizePage({ context }) {
  const liftRows = context.analysis?.topLiftGreaterThanOne || [];
  const leverageRows = context.analysis?.topLeverageGreaterThanPointFive || [];
  const convictionRows = context.analysis?.topConvictionGreaterThanOne || [];

  return (
    <Layout>
      <div className="button-row">
        <button className="primary-btn">Optimization Techniques</button>
      </div>
      <div className="chart-grid three-cols">
        <BarChart labels={liftRows.map((r) => r.sno)} values={liftRows.map((r) => r.lift)} label="Lift > 1" />
        <BarChart labels={leverageRows.map((r) => r.sno)} values={leverageRows.map((r) => r.leverage)} label="Leverage > 0.05" />
        <BarChart labels={convictionRows.map((r) => r.sno)} values={convictionRows.map((r) => (r.conviction === 'Infinity' ? 5 : r.conviction))} label="Conviction > 1" />
      </div>
    </Layout>
  );
}
