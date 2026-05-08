import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { scenariosAPI } from '../api';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { formatCurrency, formatDate, getScenarioTypeLabel } from '../utils/formatters';

/**
 * Страница списка сценариев
 */
function ScenariosPage() {
  const navigate = useNavigate();
  const [scenarios, setScenarios] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState('');
  const [deleting,  setDeleting]  = useState(null);

  useEffect(() => { loadScenarios(); }, []);

  const loadScenarios = async () => {
    try {
      setLoading(true);
      const res = await scenariosAPI.getAll();
      setScenarios(res.data.data || []);
    } catch {
      setError('Не удалось загрузить сценарии');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить сценарий? Это действие нельзя отменить.')) return;
    setDeleting(id);
    try {
      await scenariosAPI.delete(id);
      setScenarios((prev) => prev.filter((s) => s.id !== id));
    } catch {
      setError('Не удалось удалить сценарий');
    } finally {
      setDeleting(null);
    }
  };

  const handleRecalculate = async (id) => {
    try {
      await scenariosAPI.calculate(id);
      navigate(`/scenarios/${id}/results`);
    } catch {
      setError('Ошибка при пересчёте');
    }
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
      <LoadingSpinner text="Загружаем сценарии..." />
    </div>
  );

  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div className="page-header" style={{ margin: 0 }}>
          <h1 className="page-title">Мои сценарии</h1>
          <p className="page-subtitle">Управляйте финансовыми сценариями</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link to="/compare"            className="btn btn-outline">Сравнить</Link>
          <Link to="/scenarios/new"      className="btn btn-primary">+ Новый сценарий</Link>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {scenarios.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
            Сценариев пока нет
          </h3>
          <p style={{ color: '#9ca3af', marginBottom: '1.5rem' }}>
            Создайте первый сценарий, чтобы начать моделирование
          </p>
          <Link to="/scenarios/new" className="btn btn-primary">Создать сценарий</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {scenarios.map((scenario) => (
            <div key={scenario.id} className="card" style={styles.scenarioCard}>
              <div style={styles.cardLeft}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                  <h3 style={styles.scenarioName}>{scenario.name}</h3>
                  <span className={`badge ${scenario.type === 'base' ? 'badge-primary' : 'badge-success'}`}>
                    {getScenarioTypeLabel(scenario.type)}
                  </span>
                  {scenario.lastResult && (
                    <span className="badge badge-gray">Рассчитан</span>
                  )}
                </div>
                {scenario.description && (
                  <p style={styles.scenarioDesc}>{scenario.description}</p>
                )}
                <div style={styles.metaRow}>
                  <span>Доход: <strong>{formatCurrency(scenario.planned_income)}</strong></span>
                  <span>Расходы: <strong>{formatCurrency(scenario.planned_expenses)}</strong></span>
                  <span>Периодов: <strong>{scenario.periods_count}</strong></span>
                  {scenario.lastResult && (
                    <span style={{ color: parseFloat(scenario.lastResult.financial_balance) >= 0 ? '#16a34a' : '#dc2626' }}>
                      Баланс: <strong>{formatCurrency(scenario.lastResult.financial_balance)}</strong>
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.8125rem', color: '#9ca3af', marginTop: '0.5rem' }}>
                  Создан: {formatDate(scenario.created_at)}
                </div>
              </div>
              <div style={styles.cardActions}>
                <button
                  onClick={() => handleRecalculate(scenario.id)}
                  className="btn btn-success btn-sm"
                >
                  Пересчитать
                </button>
                {scenario.lastResult && (
                  <Link to={`/scenarios/${scenario.id}/results`} className="btn btn-outline btn-sm">
                    Результаты
                  </Link>
                )}
                <Link to={`/scenarios/${scenario.id}`} className="btn btn-secondary btn-sm">
                  Изменить
                </Link>
                <button
                  onClick={() => handleDelete(scenario.id)}
                  className="btn btn-danger btn-sm"
                  disabled={deleting === scenario.id}
                >
                  {deleting === scenario.id ? '...' : 'Удалить'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  scenarioCard: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' },
  cardLeft:     { flex: 1 },
  cardActions:  { display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'flex-start' },
  scenarioName: { fontSize: '1.0625rem', fontWeight: '600', color: '#111827' },
  scenarioDesc: { fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' },
  metaRow:      { display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.875rem', color: '#4b5563' }
};

export default ScenariosPage;
