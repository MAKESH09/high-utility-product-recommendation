import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import DataTable from '../components/DataTable';

export default function SupportPage({ context }) {
  const navigate = useNavigate();
  const { analyze, analysis } = context;

  const handleSupport = async () => {
    await analyze();
  };

  return (
    <Layout>
      <div className="button-row">
        <button className="primary-btn" onClick={handleSupport}>Support</button>
        <button className="secondary-btn" onClick={() => navigate('/svi')} disabled={!analysis}>Values</button>
      </div>
      <div className="split-grid">
        <div>
          <h3>Support Values</h3>
          <DataTable
            columns={[{ key: 'sno', label: 'SNO' }, { key: 'itemset', label: 'ITEMSET' }, { key: 'support', label: 'SUPPORT' }, { key: 'count', label: 'COUNT' }]}
            rows={analysis?.supportRows || []}
          />
        </div>
        <div>
          <h3>Itemsets</h3>
          <DataTable
            columns={[{ key: 'sno', label: 'SNO' }, { key: 'itemset', label: 'ITEMSET' }]}
            rows={analysis?.itemsetsOnly || []}
          />
        </div>
      </div>
    </Layout>
  );
}
