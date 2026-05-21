import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ScreenNav({ prev, next, prevLabel = 'Back', nextLabel = 'Next' }) {
  const navigate = useNavigate();
  return (
    <div className="nav-row">
      {prev ? (
        <button className="secondary-btn" onClick={() => navigate(prev)}>{prevLabel}</button>
      ) : <span />}
      {next ? (
        <button className="primary-btn" onClick={() => navigate(next)}>{nextLabel}</button>
      ) : <span />}
    </div>
  );
}
