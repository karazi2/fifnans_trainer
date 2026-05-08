import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

/**
 * График сравнения двух сценариев (базового и альтернативного)
 */
function ComparisonChart({ baseScenario, altScenario }) {
  if (!baseScenario || !altScenario) {
    return <div style={{ textAlign: 'center', color: '#9ca3af', padding: '2rem' }}>Выберите оба сценария для сравнения</div>;
  }

  const base = baseScenario.lastResult;
  const alt  = altScenario.lastResult;

  if (!base || !alt) {
    return (
      <div className="alert alert-warning">
        Для сравнения необходимо выполнить расчёт для обоих сценариев
      </div>
    );
  }

  const labels = ['Общий доход', 'Общие расходы', 'Баланс', 'Прогноз накоплений'];

  const data = {
    labels,
    datasets: [
      {
        label: baseScenario.name,
        data: [
          parseFloat(base.total_income),
          parseFloat(base.total_expenses),
          parseFloat(base.financial_balance),
          parseFloat(base.projected_savings)
        ],
        backgroundColor: 'rgba(37, 99, 235, 0.7)',
        borderColor: 'rgba(37, 99, 235, 1)',
        borderWidth: 1,
        borderRadius: 4
      },
      {
        label: altScenario.name,
        data: [
          parseFloat(alt.total_income),
          parseFloat(alt.total_expenses),
          parseFloat(alt.financial_balance),
          parseFloat(alt.projected_savings)
        ],
        backgroundColor: 'rgba(22, 163, 74, 0.7)',
        borderColor: 'rgba(22, 163, 74, 1)',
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
        text: 'Сравнение сценариев',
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
        ticks: {
          callback: (v) => v.toLocaleString('ru-RU') + ' ₽'
        }
      }
    }
  };

  return <Bar data={data} options={options} />;
}

export default ComparisonChart;
