// src/pages/AnalyticsPage.js
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Pie, Line } from 'react-chartjs-2'; // 1. Import the Line chart component
import ChartDataLabels from 'chartjs-plugin-datalabels';

// 2. Import all necessary elements for both Pie and Line charts from chart.js
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
} from 'chart.js';

import expenseService from '../services/expenseService';

// 3. Register all the required elements
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  ChartDataLabels,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title
);

function AnalyticsPage() {
  const [expenses, setExpenses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem('user'));
  const token = user?.token;

  // Fetch expenses logic (no changes)
  useEffect(() => {
    if (!token) {
      setIsLoading(false);
      return;
    }
    const fetchExpenses = async () => {
      try {
        const data = await expenseService.getExpenses(token);
        setExpenses(data);
      } catch (error) {
        toast.error(error.message || 'Failed to fetch analytics data');
      } finally {
        setIsLoading(false);
      }
    };
    fetchExpenses();
  }, [token]);

  // Data processing for Monthly Summary list (no changes)
  const monthlyTotals = expenses.reduce((acc, expense) => {
    const month = new Date(expense.date).toLocaleString('en-US', { month: 'long', year: 'numeric' });
    acc[month] = (acc[month] || 0) + expense.amount;
    return acc;
  }, {});

  // Data processing for Category Pie Chart (no changes)
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  const pieChartData = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        label: 'Expenses by Category',
        data: Object.values(categoryTotals),
        backgroundColor: [
          'rgba(52, 152, 219, 0.7)', 'rgba(46, 204, 113, 0.7)', 'rgba(241, 196, 15, 0.7)',
          'rgba(230, 126, 34, 0.7)', 'rgba(155, 89, 182, 0.7)', 'rgba(231, 76, 60, 0.7)',
        ],
        borderColor: '#1c1c1c',
        borderWidth: 2,
      },
    ],
  };

  const pieChartOptions = {
    plugins: {
      legend: { position: 'top', labels: { color: '#ffffff', font: { size: 14 }}},
      datalabels: {
        formatter: (value, context) => {
          const total = context.chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
          const percentage = ((value / total) * 100);
          return percentage < 5 ? '' : percentage.toFixed(1) + '%';
        },
        color: '#ffffff',
        font: { weight: 'bold', size: 16 },
        textShadow: { strokeColor: 'black', strokeWidth: 4, color: 'black' }
      }
    }
  };

  // 4. --- NEW: Process data for the Line Chart ---
  const lineChartProcessData = expenses
    .sort((a, b) => new Date(a.date) - new Date(b.date)) // Sort chronologically
    .reduce((acc, expense) => {
      const monthYear = new Date(expense.date).toLocaleString('en-US', { month: 'short', year: 'numeric' });
      if (!acc[monthYear]) {
        acc[monthYear] = 0;
      }
      acc[monthYear] += expense.amount;
      return acc;
    }, {});

  const lineChartData = {
    labels: Object.keys(lineChartProcessData), // X-axis: ['Jul 2025', 'Aug 2025', ...]
    datasets: [
      {
        label: 'Monthly Spending',
        data: Object.values(lineChartProcessData), // Y-axis: [100, 1000, ...]
        fill: true,
        backgroundColor: 'rgba(52, 152, 219, 0.2)',
        borderColor: 'rgba(52, 152, 219, 1)',
        pointBackgroundColor: '#fff',
        pointBorderColor: 'rgba(52, 152, 219, 1)',
        tension: 0.3,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { beginAtZero: true, ticks: { color: '#aaa' }, grid: { color: 'rgba(255, 255, 255, 0.1)' }},
      x: { ticks: { color: '#aaa' }, grid: { color: 'rgba(255, 255, 255, 0.1)' }}
    },
    plugins: {
      legend: { display: false },
      title: { display: false },
    }
  };
  
  if (isLoading) return <div className="page-content"><h2>Loading Analytics...</h2></div>;

  return (
    <div className="page-content analytics-container">
      <h1 className="heading">Your Financial Analytics</h1>

      {/* Monthly Summary Card (no changes) */}
      <div className="summary-card">
        <h2>Monthly Summary</h2>
        {Object.keys(monthlyTotals).length > 0 ? (
          <ul>
            {Object.entries(monthlyTotals).map(([month, total]) => (
              <li key={month}>
                <span>{month}</span>
                <span className="total-amount">${total.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        ) : <p>No expenses to analyze yet.</p>}
      </div>

      {/* 5. --- NEW: Grid layout for the two charts --- */}
      <div className="charts-grid">
        <div className="summary-card">
          <h2>Category Breakdown</h2>
           {expenses.length > 0 ? (
              <div className="chart-container">
                  <Pie data={pieChartData} options={pieChartOptions} />
              </div>
           ) : <p>No expenses to chart yet.</p>}
        </div>
        <div className="summary-card">
            <h2>Spending Trend</h2>
            {expenses.length > 0 ? (
                <div className="chart-container-line">
                    <Line data={lineChartData} options={lineChartOptions} />
                </div>
            ) : <p>Not enough data for a trend analysis.</p>}
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;