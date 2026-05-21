import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import DataTable from '../components/DataTable';

export default function AprioriPage({ context }) {
  const navigate = useNavigate();
  return (
    <Layout>
      <div className="button-row">
        <button className="primary-btn" onClick={() => navigate('/apriori')}>Apriori Algorithm</button>
        <button className="secondary-btn" onClick={() => navigate('/visualization')}>Visualize</button>
      </div>
      <DataTable
        columns={[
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
        ]}
        rows={context.analysis?.rules || []}
      />
    </Layout>
  );
}
