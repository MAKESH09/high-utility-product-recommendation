import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { BarChart } from '../components/Charts';

export default function SviPage({ context }) {
  const navigate = useNavigate();
  const rows = context.analysis?.supportRows || [];
  return (
    <Layout>
      <div className="button-row">
        <button className="primary-btn" onClick={() => navigate('/svi')}>SVI</button>
        <button className="secondary-btn" onClick={() => navigate('/apriori')} disabled={!rows.length}>Association Rules</button>
      </div>
      <BarChart labels={rows.map((r) => r.itemset)} values={rows.map((r) => r.support)} label="Support vs Itemsets" />
    </Layout>
  );
}
