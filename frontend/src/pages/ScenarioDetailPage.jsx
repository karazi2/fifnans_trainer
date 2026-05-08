import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { scenariosAPI } from '../api';
import ScenarioForm from '../components/forms/ScenarioForm';
import LoadingSpinner from '../components/common/LoadingSpinner';

/**
 * Страница создания / редактирования сценария
 */
function ScenarioDetailPage() {
  const { id }   = useParams();
  const navigate = useNavigate();
  const isNew    = id === 'new';

  const [scenario, setScenario] = useState(null);
  const [loading,  setLoading]  = useState(!isNew);
  const [saving,   setSaving]   = useState(false);
  const [error,    setError]    = useState('');

  useEffect(() => {
    if (!isNew) loadScenario();
  }, [id]);

  const loadScenario = async () => {
    try {
      setLoading(true);
      const res = await scenariosAPI.getById(id);
      setScenario(res.data.data);
    } catch {
      setError('Сценарий не найден');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (data) => {
    setSaving(true);
    setError('');
    try {
      let res;
      if (isNew) {
        res = await scenariosAPI.create(data);
        // После создания сразу запускаем расчёт
        await scenariosAPI.calculate(res.data.data.id);
        navigate(`/scenarios/${res.data.data.id}/results`);
      } else {
        await scenariosAPI.update(id, data);
        await scenariosAPI.calculate(id);
        navigate(`/scenarios/${id}/results`);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Ошибка сохранения');
      setSaving(false);
    }
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
      <LoadingSpinner text="Загружаем сценарий..." />
    </div>
  );

  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/scenarios" style={{ color: '#6b7280', fontSize: '0.875rem' }}>
          ← Назад к сценариям
        </Link>
      </div>

      <div className="page-header">
        <h1 className="page-title">{isNew ? 'Новый сценарий' : 'Редактировать сценарий'}</h1>
        <p className="page-subtitle">
          {isNew
            ? 'Задайте параметры сценария — система рассчитает показатели автоматически'
            : 'Измените параметры и запустите пересчёт'
          }
        </p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card" style={{ maxWidth: '720px' }}>
        <ScenarioForm
          initialData={scenario}
          onSubmit={handleSubmit}
          loading={saving}
        />
      </div>
    </div>
  );
}

export default ScenarioDetailPage;
