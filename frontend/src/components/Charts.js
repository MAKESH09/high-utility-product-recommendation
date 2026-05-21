import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, BarElement);

export function LineChart({ labels, values, label }) {
  return (
    <div className="chart-box">
      <Line
        data={{
          labels,
          datasets: [{ label, data: values, borderWidth: 2, tension: 0.3 }]
        }}
        options={{ responsive: true, plugins: { legend: { display: true } } }}
      />
    </div>
  );
}

export function BarChart({ labels, values, label }) {
  return (
    <div className="chart-box">
      <Bar
        data={{
          labels,
          datasets: [{ label, data: values, borderWidth: 1 }]
        }}
        options={{ responsive: true, plugins: { legend: { display: true } } }}
      />
    </div>
  );
}
