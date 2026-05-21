import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

export default function LoginPage({ auth }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await auth.login(form);
      navigate('/upload');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    }
  };

  return (
    <Layout>
      <form onSubmit={onSubmit} className="form-grid">
        <label>USERNAME</label>
        <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
        <label>PASSWORD</label>
        <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <div className="error-box">{error}</div>}
        <div className="button-row">
          <button type="submit" className="primary-btn">Login</button>
          <button type="button" className="secondary-btn" onClick={() => navigate('/register')}>NewLogin</button>
        </div>
      </form>
    </Layout>
  );
}
