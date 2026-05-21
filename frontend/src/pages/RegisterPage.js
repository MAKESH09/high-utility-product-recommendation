import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

export default function RegisterPage({ auth }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '', password: '', userid: '', emailid: '', phoneno: '', address: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await auth.register(form);
      setMessage('Registered successfully. Redirecting to login...');
      setTimeout(() => navigate('/'), 800);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    }
  };

  return (
    <Layout>
      <form onSubmit={onSubmit} className="form-grid">
        <label>USERNAME</label>
        <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
        <label>PASSWORD</label>
        <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <label>USERID</label>
        <input value={form.userid} onChange={(e) => setForm({ ...form, userid: e.target.value })} />
        <label>EMAILID</label>
        <input value={form.emailid} onChange={(e) => setForm({ ...form, emailid: e.target.value })} />
        <label>PHONENO</label>
        <input value={form.phoneno} onChange={(e) => setForm({ ...form, phoneno: e.target.value })} />
        <label>ADDRESS</label>
        <textarea rows="3" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        {error && <div className="error-box">{error}</div>}
        {message && <div className="success-box">{message}</div>}
        <div className="button-row">
          <button type="submit" className="primary-btn">Register</button>
          <button type="button" className="secondary-btn" onClick={() => navigate('/')}>Back</button>
        </div>
      </form>
    </Layout>
  );
}
