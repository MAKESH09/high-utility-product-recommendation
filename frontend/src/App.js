import React, { useMemo, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UploadPage from './pages/UploadPage';
import SupportPage from './pages/SupportPage';
import SviPage from './pages/SviPage';
import AprioriPage from './pages/AprioriPage';
import VisualizationPage from './pages/VisualizationPage';
import LiftPage from './pages/LiftPage';
import LeveragePage from './pages/LeveragePage';
import ConvictionPage from './pages/ConvictionPage';
import OptimizePage from './pages/OptimizePage';

const API_URL = 'http://localhost:5000';

export default function App() {
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [csvText, setCsvText] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [minSupport, setMinSupport] = useState(0.2);
  const [topN, setTopN] = useState(10);

  const auth = useMemo(
    () => ({
      login: async (form) => {
        const response = await axios.post(`${API_URL}/api/auth/login`, form);
        setUser(response.data.user);
        return response.data;
      },
      register: async (form) => {
        const response = await axios.post(`${API_URL}/api/auth/register`, form);
        return response.data;
      }
    }),
    []
  );

  const uploadContext = {
    user,
    csvText,
    transactions,
    minSupport,
    topN,
    setMinSupport,
    setTopN,
    setCsvText,
    setTransactions,
    analyze: async () => {
      const response = await axios.post(`${API_URL}/api/analyze`, {
        transactions,
        minSupport,
        topN
      });
      setAnalysis(response.data);
      return response.data;
    },
    analysis
  };

  const protectedElement = (element) => (user ? element : <Navigate to="/" replace />);

  return (
    <Routes>
      <Route path="/" element={<LoginPage auth={auth} />} />
      <Route path="/register" element={<RegisterPage auth={auth} />} />
      <Route path="/upload" element={protectedElement(<UploadPage context={uploadContext} />)} />
      <Route path="/support" element={protectedElement(<SupportPage context={uploadContext} />)} />
      <Route path="/svi" element={protectedElement(<SviPage context={uploadContext} />)} />
      <Route path="/apriori" element={protectedElement(<AprioriPage context={uploadContext} />)} />
      <Route path="/visualization" element={protectedElement(<VisualizationPage context={uploadContext} />)} />
      <Route path="/lift" element={protectedElement(<LiftPage context={uploadContext} />)} />
      <Route path="/leverage" element={protectedElement(<LeveragePage context={uploadContext} />)} />
      <Route path="/conviction" element={protectedElement(<ConvictionPage context={uploadContext} />)} />
      <Route path="/optimize" element={protectedElement(<OptimizePage context={uploadContext} />)} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
