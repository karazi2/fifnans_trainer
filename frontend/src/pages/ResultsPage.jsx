import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { scenariosAPI } from '../api';
import LoadingSpinner from '../components/common/LoadingSpinner';
import BalanceChart  from '../components/charts/BalanceChart';
import SavingsChart  from '../components/charts/SavingsChart';
import { formatCurrency, formatPercent, getScenarioTypeLabel } from '../utils/formatters';

/**
 * Страница результатов расчёта сценария.
 * Всегда вызывает /calculate при загрузке — это идемпотентная операция,
 * которая возвращает сразу result + scenario + periodsData за один запрос.
 */
function ResultsPage() {
  const { id } = useParams();

  const [result,      setResult]      = useState(null);
  const [scenario,    setScenario]    = useState(null);
  const [periodsData, setPeriodsData] = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState('');

  useEffect(() => {
    runCalculate();
  }, [id]);

  const runCalculate = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await scenariosAPI.calculate(id);
      const data = res.data.data;
      // /calculate возвращает: { id, scenario_id, total_income, ..., periodsData, scenario }
      setResult(data);
      setScenario(data.scenario);
      setPeriodsData(data.periodsData || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Ошибка при выполнении расчёта');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
      <LoadingSpinner text="Выполняем расчёт..." />
    </div>
  );

  if (error) return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      <div className="alert alert-error">{error}</div>
      <Link to="/scenarios" className="btn btn-secondary">← Назад к сценариям</Link>
    </div>
  );

  const balance = parseFloat(result?.financial_balance || 0);

  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      {/* Шапка */}
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <Link to="/scenarios" style={{ color: '#6b7280', fontSize: '0.875rem' }}>
            ← Назад к сценариям
          </Link>
          <h1 className="page-title" style={{ marginTop: '0.5rem' }}>
            {scenario?.name || 'Результаты'}
          </h1>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span className={`badge ${scenario?.type === 'base' ? 'badge-primary' : 'badge-success'}`}>
              {getScenarioTypeLabel(scenario?.type)}
            </span>
            <span style={{ fontSize: '0.875rem', color: '#9ca3af' }}>
              Горизонт: {scenario?.periods_count} мес.
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={runCalculate} className="btn btn-primary" disabled={loading}>
            Пересчитать
          </button>
          <Link to={`/scenarios/${id}`} className="btn btn-secondary">Изменить</Link>
          <Link to="/compare" className="btn btn-outline">Сравнить</Link>
        </div>
      </div>

      {/* Ключевые показатели */}
      <div className="grid grid-4" style={{ gap: '1rem', marginBottom: '2rem' }}>
        <div className="metric-card">
          <div className="metric-label">Общий доход</div>
          <div className="metric-value positive">{formatCurrency(result?.total_income)}</div>
          <div style={{ fontSize: '0.8125rem', color: '#9ca3af', marginTop: '0.25rem' }}>
            за {scenario?.periods_count} мес.
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Общие расходы</div>
          <div className="metric-value negative">{formatCurrency(result?.total_expenses)}</div>
          <div style={{ fontSize: '0.8125rem', color: '#9ca3af', marginTop: '0.25rem' }}>
            за {scenario?.periods_count} мес.
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Финансовый баланс</div>
          <div className={`metric-value ${balance >= 0 ? 'positive' : 'negative'}`}>
            {balance >= 0 ? '+' : ''}{formatCurrency(balance)}
          </div>
          <div style={{ fontSize: '0.8125rem', color: '#9ca3af', marginTop: '0.25rem' }}>
            доходы − расходы
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Уровень сбережений</div>
          <div className={`metric-value ${parseFloat(result?.savings_rate) >= 0 ? 'positive' : 'negative'}`}>
            {formatPercent(result?.savings_rate)}
          </div>
          <div style={{ fontSize: '0.8125rem', color: '#9ca3af', marginTop: '0.25rem' }}>
            от дохода
          </div>
        </div>
      </div>

      {/* Прогноз накоплений */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem', background: balance >= 0 ? '#f0fdf4' : '#fef2f2', border: `1px solid ${balance >= 0 ? '#bbf7d0' : '#fecaca'}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.8125rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', color: balance >= 0 ? '#16a34a' : '#dc2626', marginBottom: '0.5rem' }}>
              Прогноз накоплений
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: balance >= 0 ? '#15803d' : '#b91c1c' }}>
              {formatCurrency(result?.projected_savings)}
            </div>
          </div>
          <div style={{ fontSize: '0.9375rem', color: balance >= 0 ? '#16a34a' : '#dc2626', maxWidth: '280px' }}>
            {balance >= 0
              ? `За ${scenario?.periods_count} мес. вы накопите эту сумму при текущих параметрах.`
              : `Внимание: расходы с обязательствами превышают доходы. Рекомендуется пересмотреть бюджет.`
            }
          </div>
        </div>
      </div>

      {/* Графики */}
      {periodsData.length > 0 && (
        <div className="grid grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
          <div className="card">
            <BalanceChart periodsData={periodsData} periodType="month" />
          </div>
          <div className="card">
            <SavingsChart periodsData={periodsData} periodType="month" />
          </div>
        </div>
      )}

      {/* Параметры сценария */}
      <div className="card">
        <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#374151', marginBottom: '1rem' }}>
          Параметры сценария
        </h3>
        <div className="grid grid-4" style={{ gap: '1rem' }}>
          {[
            { label: 'Доход / месяц',        value: formatCurrency(scenario?.planned_income) },
            { label: 'Расходы / месяц',      value: formatCurrency(scenario?.planned_expenses) },
            { label: 'Обязательства / месяц',value: formatCurrency(scenario?.planned_obligations) },
            { label: 'Горизонт, месяцев',    value: scenario?.periods_count ?? '—' }
          ].map((p) => (
            <div key={p.label} style={{ background: '#f9fafb', borderRadius: '6px', padding: '0.875rem' }}>
              <div style={{ fontSize: '0.75rem', color: '#9ca3af', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.375rem' }}>
                {p.label}
              </div>
              <div style={{ fontSize: '1.0625rem', fontWeight: '600', color: '#111827' }}>{p.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ResultsPage;
