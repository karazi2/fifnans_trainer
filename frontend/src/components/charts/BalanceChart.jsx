import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

/**
 * График баланса доходов и расходов по периодам
 */
function BalanceChart({ periodsData, periodType = 'month' }) {
  if (!periodsData || periodsData.length === 0) {
    return <div style={{ textAlign: 'center', color: '#9ca3af', padding: '2rem' }}>Нет данных для графика</div>;
  }

  const label = periodType === 'year' ? 'Год' : 'Месяц';
  const labels = periodsData.map((d) => `${label} ${d.period}`);

  const data = {
    labels,
    datasets: [
      {
        label: 'Доходы',
        data: periodsData.map((d) => d.income),
        backgroundColor: 'rgba(22, 163, 74, 0.7)',
        borderColor: 'rgba(22, 163, 74, 1)',
        borderWidth: 1,
        borderRadius: 4
      },
      {
        label: 'Расходы',
        data: periodsData.map((d) => d.expenses),
        backgroundColor: 'rgba(220, 38, 38, 0.7)',
        borderColor: 'rgba(220, 38, 38, 1)',
        borderWidth: 1,
        borderRadius: 4
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: {
        display: true,
        text: 'Динамика доходов и расходов',
        font: { size: 14, weight: '600' }
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: ${ctx.raw.toLocaleString('ru-RU')} ₽`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (v) => v.toLocaleString('ru-RU') + ' ₽'
        }
      }
    }
  };

  return <Bar data={data} options={options} />;
}

export default BalanceChart;
