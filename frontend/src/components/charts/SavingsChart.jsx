import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, Filler
);

/**
 * График динамики накоплений по периодам
 */
function SavingsChart({ periodsData, periodType = 'month' }) {
  if (!periodsData || periodsData.length === 0) {
    return <div style={{ textAlign: 'center', color: '#9ca3af', padding: '2rem' }}>Нет данных для графика</div>;
  }

  const label = periodType === 'year' ? 'Год' : 'Месяц';
  const labels = periodsData.map((d) => `${label} ${d.period}`);

  const data = {
    labels,
    datasets: [
      {
        label: 'Накопления (нарастающим итогом)',
        data: periodsData.map((d) => d.cumulativeSavings),
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: periodsData.length <= 24 ? 4 : 2,
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: {
        display: true,
        text: 'Прогноз накоплений',
        font: { size: 14, weight: '600' }
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `Накопления: ${ctx.raw.toLocaleString('ru-RU')} ₽`
        }
      }
    },
    scales: {
      y: {
        ticks: {
          callback: (v) => v.toLocaleString('ru-RU') + ' ₽'
        }
      }
    }
  };

  return <Line data={data} options={options} />;
}

export default SavingsChart;
