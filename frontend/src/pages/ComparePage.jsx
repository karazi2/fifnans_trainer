import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { scenariosAPI } from '../api';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ComparisonChart from '../components/charts/ComparisonChart';
import { formatCurrency, formatPercent, getScenarioTypeLabel } from '../utils/formatters';

/**
 * Страница сравнения двух финансовых сценариев
 */
function ComparePage() {
  const [scenarios,  setScenarios]  = useState([]);
  const [selectedA,  setSelectedA]  = useState('');
  const [selectedB,  setSelectedB]  = useState('');
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState('');

  useEffect(() => { loadScenarios(); }, []);

  const loadScenarios = async () => {
    try {
      const res = await scenariosAPI.getAll();
      setScenarios(res.data.data || []);
    } catch {
      setError('Не удалось загрузить сценарии');
    } finally {
      setLoading(false);
    }
  };

  const scenarioA = scenarios.find((s) => s.id === parseInt(selectedA));
  const scenarioB = scenarios.find((s) => s.id === parseInt(selectedB));

  const getDiff = (a, b, field) => {
    if (!a?.lastResult || !b?.lastResult) return null;
    return parseFloat(b.lastResult[field]) - parseFloat(a.lastResult[field]);
  };

  const DiffBadge = ({ diff }) => {
    if (diff === null) return null;
    const isPositive = diff >= 0;
    return (
      <span className={`badge ${isPositive ? 'badge-success' : 'badge-danger'}`} style={{ marginLeft: '0.5rem', fontSize: '0.75rem' }}>
        {isPositive ? '+' : ''}{formatCurrency(diff)}
      </span>
    );
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
      <LoadingSpinner text="Загружаем сценарии..." />
    </div>
  );

  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      <div className="page-header">
        <h1 className="page-title">Сравнение сценариев</h1>
        <p className="page-subtitle">Выберите два сценария для сравнения ключевых показателей</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {scenarios.length < 2 ? (
        <div className="alert alert-info">
          Для сравнения необходимо минимум два сценария.{' '}
          <Link to="/scenarios/new">Создать сценарий →</Link>
        </div>
      ) : (
        <>
          {/* Выбор сценариев */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div className="grid grid-2" style={{ gap: '1.5rem' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Сценарий A</label>
                <select
                  className="form-control"
                  value={selectedA}
                  onChange={(e) => setSelectedA(e.target.value)}
                >
                  <option value="">— Выберите сценарий —</option>
                  {scenarios.map((s) => (
                    <option key={s.id} value={s.id} disabled={s.id === parseInt(selectedB)}>
                      {s.name} ({getScenarioTypeLabel(s.type)})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Сценарий B</label>
                <select
                  className="form-control"
                  value={selectedB}
                  onChange={(e) => setSelectedB(e.target.value)}
                >
                  <option value="">— Выберите сценарий —</option>
                  {scenarios.map((s) => (
                    <option key={s.id} value={s.id} disabled={s.id === parseInt(selectedA)}>
                      {s.name} ({getScenarioTypeLabel(s.type)})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Результаты сравнения */}
          {scenarioA && scenarioB && (
            <>
              {/* Таблица показателей */}
              <div className="card" style={{ marginBottom: '1.5rem', overflowX: 'auto' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#374151', marginBottom: '1.25rem' }}>
                  Ключевые показатели
                </h3>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Показатель</th>
                      <th style={styles.th}>{scenarioA.name}</th>
                      <th style={styles.th}>{scenarioB.name}</th>
                      <th style={styles.th}>Разница (B − A)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { label: 'Плановый доход',     fieldS: 'planned_income',     fieldR: null },
                      { label: 'Плановые расходы',   fieldS: 'planned_expenses',   fieldR: null },
                      { label: 'Обязательства',      fieldS: 'planned_obligations',fieldR: null },
                      { label: 'Периодов',           fieldS: 'periods_count',      fieldR: null, isCnt: true },
                      { label: 'Общий доход',        fieldS: null, fieldR: 'total_income' },
                      { label: 'Общие расходы',      fieldS: null, fieldR: 'total_expenses' },
                      { label: 'Финансовый баланс',  fieldS: null, fieldR: 'financial_balance' },
                      { label: 'Прогноз накоплений', fieldS: null, fieldR: 'projected_savings' },
                      { label: 'Уровень сбережений', fieldS: null, fieldR: 'savings_rate', isPct: true }
                    ].map((row) => {
                      const getVal = (scenario, field, isResult) => {
                        if (!field) return '—';
                        const src = isResult ? scenario.lastResult : scenario;
                        if (!src) return '—';
                        return src[field] ?? '—';
                      };
                      const valA = getVal(scenarioA, row.fieldS || row.fieldR, !!row.fieldR);
                      const valB = getVal(scenarioB, row.fieldS || row.fieldR, !!row.fieldR);
                      const diff = row.fieldR ? getDiff(scenarioA, scenarioB, row.fieldR) : null;

                      return (
                        <tr key={row.label}>
                          <td style={styles.tdLabel}>{row.label}</td>
                          <td style={styles.td}>
                            {row.isCnt ? valA : row.isPct ? formatPercent(valA) : formatCurrency(valA)}
                          </td>
                          <td style={styles.td}>
                            {row.isCnt ? valB : row.isPct ? formatPercent(valB) : formatCurrency(valB)}
                          </td>
                          <td style={styles.td}>
                            {diff !== null && (
                              <span style={{ color: diff >= 0 ? '#16a34a' : '#dc2626', fontWeight: '600' }}>
                                {diff >= 0 ? '+' : ''}{row.isPct ? formatPercent(diff) : formatCurrency(diff)}
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* График сравнения */}
              <div className="card">
                <ComparisonChart baseScenario={scenarioA} altScenario={scenarioB} />
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

const styles = {
  table:   { width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' },
  th:      { padding: '0.625rem 0.875rem', background: '#f9fafb', textAlign: 'left', fontWeight: '600', color: '#374151', borderBottom: '1px solid #e5e7eb', whiteSpace: 'nowrap' },
  td:      { padding: '0.625rem 0.875rem', borderBottom: '1px solid #f3f4f6', color: '#1f2937' },
  tdLabel: { padding: '0.625rem 0.875rem', borderBottom: '1px solid #f3f4f6', color: '#6b7280', fontWeight: '500' }
};

export default ComparePage;
