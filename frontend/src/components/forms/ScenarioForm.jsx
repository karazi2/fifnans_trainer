import React, { useState } from 'react';

/**
 * Форма создания / редактирования финансового сценария.
 * Все денежные показатели — за месяц.
 * Горизонт планирования — в месяцах.
 */
function ScenarioForm({ initialData, onSubmit, loading = false }) {
  const data = initialData || {};

  const [values, setValues] = useState({
    name:               data.name               || '',
    description:        data.description        || '',
    type:               data.type               || 'base',
    plannedIncome:      data.planned_income     ?? '',
    plannedExpenses:    data.planned_expenses   ?? '',
    plannedObligations: data.planned_obligations?? '',
    periodsCount:       data.periods_count      || 12
  });
  const [errors, setErrors] = useState({});

  // Предварительный расчёт баланса — показываем прямо в форме
  const previewBalance =
    (parseFloat(values.plannedIncome)      || 0) -
    (parseFloat(values.plannedExpenses)    || 0) -
    (parseFloat(values.plannedObligations) || 0);

  const validate = () => {
    const e = {};
    if (!values.name.trim())
      e.name = 'Название сценария обязательно';
    if (values.plannedIncome === '')
      e.plannedIncome = 'Введите плановый доход';
    if (values.plannedExpenses === '')
      e.plannedExpenses = 'Введите плановые расходы';
    if (!values.periodsCount || parseInt(values.periodsCount) < 1)
      e.periodsCount = 'Количество месяцев должно быть ≥ 1';
    if (parseInt(values.periodsCount) > 360)
      e.periodsCount = 'Максимум 360 месяцев';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name:               values.name.trim(),
      description:        values.description.trim(),
      type:               values.type,
      plannedIncome:      parseFloat(values.plannedIncome)      || 0,
      plannedExpenses:    parseFloat(values.plannedExpenses)    || 0,
      plannedObligations: parseFloat(values.plannedObligations) || 0,
      periodsCount:       parseInt(values.periodsCount)         || 12
    });
  };

  return (
    <form onSubmit={handleSubmit}>

      {/* Название */}
      <div className="form-group">
        <label className="form-label">Название сценария *</label>
        <input
          type="text"
          className={`form-control${errors.name ? ' error' : ''}`}
          placeholder="Например: Сценарий с повышением зарплаты"
          value={values.name}
          onChange={handleChange('name')}
        />
        {errors.name && <div className="form-error">{errors.name}</div>}
      </div>

      {/* Описание */}
      <div className="form-group">
        <label className="form-label">Описание</label>
        <textarea
          className="form-control"
          rows={2}
          placeholder="Опишите допущения и условия сценария"
          value={values.description}
          onChange={handleChange('description')}
          style={{ resize: 'vertical' }}
        />
      </div>

      {/* Тип сценария */}
      <div className="form-group">
        <label className="form-label">Тип сценария</label>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '0.25rem' }}>
          {[
            { value: 'base',        label: 'Базовый' },
            { value: 'alternative', label: 'Альтернативный' }
          ].map((t) => (
            <label key={t.value} style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', cursor: 'pointer' }}>
              <input
                type="radio" name="type" value={t.value}
                checked={values.type === t.value}
                onChange={handleChange('type')}
              />
              <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>{t.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="divider" />

      {/* Плановые показатели */}
      <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.25rem', color: '#374151' }}>
        Плановые показатели
      </h3>
      <p style={{ fontSize: '0.8125rem', color: '#9ca3af', marginBottom: '1rem' }}>
        Все суммы указываются <strong>за месяц</strong>
      </p>

      <div className="grid grid-2" style={{ gap: '1.25rem' }}>

        <div className="form-group">
          <label className="form-label">Доход, ₽ / месяц *</label>
          <input
            type="number" min="0" step="0.01"
            className={`form-control${errors.plannedIncome ? ' error' : ''}`}
            placeholder="Например: 100 000"
            value={values.plannedIncome}
            onChange={handleChange('plannedIncome')}
          />
          {errors.plannedIncome && <div className="form-error">{errors.plannedIncome}</div>}
        </div>

        <div className="form-group">
          <label className="form-label">Расходы, ₽ / месяц *</label>
          <input
            type="number" min="0" step="0.01"
            className={`form-control${errors.plannedExpenses ? ' error' : ''}`}
            placeholder="Например: 60 000"
            value={values.plannedExpenses}
            onChange={handleChange('plannedExpenses')}
          />
          {errors.plannedExpenses && <div className="form-error">{errors.plannedExpenses}</div>}
          <div className="form-hint">Без учёта обязательств</div>
        </div>

        <div className="form-group">
          <label className="form-label">Обязательства, ₽ / месяц</label>
          <input
            type="number" min="0" step="0.01"
            className="form-control"
            placeholder="Например: 15 000"
            value={values.plannedObligations}
            onChange={handleChange('plannedObligations')}
          />
          <div className="form-hint">Кредиты, ипотека, обязательные платежи</div>
        </div>

        <div className="form-group">
          <label className="form-label">Горизонт прогноза, месяцев *</label>
          <input
            type="number" min="1" max="360"
            className={`form-control${errors.periodsCount ? ' error' : ''}`}
            value={values.periodsCount}
            onChange={handleChange('periodsCount')}
          />
          {errors.periodsCount
            ? <div className="form-error">{errors.periodsCount}</div>
            : <div className="form-hint">От 1 до 360 месяцев</div>
          }
        </div>

      </div>

      {/* Предварительный расчёт баланса */}
      <div style={{
        background: previewBalance >= 0 ? '#f0fdf4' : '#fef2f2',
        border: `1px solid ${previewBalance >= 0 ? '#bbf7d0' : '#fecaca'}`,
        borderRadius: '6px', padding: '0.75rem 1rem',
        fontSize: '0.875rem', marginBottom: '1.5rem',
        color: previewBalance >= 0 ? '#16a34a' : '#dc2626'
      }}>
        <strong>Баланс / месяц:</strong>{' '}
        {previewBalance >= 0 ? '+' : ''}
        {previewBalance.toLocaleString('ru-RU')} ₽
        <span style={{ color: '#9ca3af', marginLeft: '0.75rem', fontWeight: 400 }}>
          (доход − расходы − обязательства)
        </span>
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Сохранение...' : 'Сохранить сценарий'}
      </button>
    </form>
  );
}

export default ScenarioForm;
