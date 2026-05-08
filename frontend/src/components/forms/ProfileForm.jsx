import React, { useState } from 'react';

/**
 * Форма ввода / редактирования финансового профиля.
 * Все показатели вводятся за месяц.
 */
function ProfileForm({ initialData, onSubmit, loading = false }) {
  const data = initialData || {};

  const [values, setValues] = useState({
    totalIncome:  data.total_income   ?? '',
    totalExpenses:data.total_expenses ?? '',
    savings:      data.savings        ?? '',
    obligations:  data.obligations    ?? ''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (values.totalIncome === '')
      e.totalIncome = 'Введите доход';
    else if (parseFloat(values.totalIncome) < 0)
      e.totalIncome = 'Доход не может быть отрицательным';

    if (values.totalExpenses === '')
      e.totalExpenses = 'Введите расходы';
    else if (parseFloat(values.totalExpenses) < 0)
      e.totalExpenses = 'Расходы не могут быть отрицательными';

    if (values.savings !== '' && parseFloat(values.savings) < 0)
      e.savings = 'Накопления не могут быть отрицательными';
    if (values.obligations !== '' && parseFloat(values.obligations) < 0)
      e.obligations = 'Обязательства не могут быть отрицательными';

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
      totalIncome:  parseFloat(values.totalIncome)   || 0,
      totalExpenses:parseFloat(values.totalExpenses) || 0,
      savings:      parseFloat(values.savings)       || 0,
      obligations:  parseFloat(values.obligations)   || 0
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-2" style={{ gap: '1.25rem' }}>

        <div className="form-group">
          <label className="form-label">Доход, ₽ / месяц *</label>
          <input
            type="number" min="0" step="0.01"
            className={`form-control${errors.totalIncome ? ' error' : ''}`}
            placeholder="Например: 100 000"
            value={values.totalIncome}
            onChange={handleChange('totalIncome')}
          />
          {errors.totalIncome && <div className="form-error">{errors.totalIncome}</div>}
        </div>

        <div className="form-group">
          <label className="form-label">Расходы, ₽ / месяц *</label>
          <input
            type="number" min="0" step="0.01"
            className={`form-control${errors.totalExpenses ? ' error' : ''}`}
            placeholder="Например: 65 000"
            value={values.totalExpenses}
            onChange={handleChange('totalExpenses')}
          />
          {errors.totalExpenses && <div className="form-error">{errors.totalExpenses}</div>}
        </div>

        <div className="form-group">
          <label className="form-label">Текущие накопления, ₽</label>
          <input
            type="number" min="0" step="0.01"
            className={`form-control${errors.savings ? ' error' : ''}`}
            placeholder="Например: 200 000"
            value={values.savings}
            onChange={handleChange('savings')}
          />
          {errors.savings && <div className="form-error">{errors.savings}</div>}
          <div className="form-hint">Ваша текущая сумма сбережений</div>
        </div>

        <div className="form-group">
          <label className="form-label">Обязательства, ₽ / месяц</label>
          <input
            type="number" min="0" step="0.01"
            className={`form-control${errors.obligations ? ' error' : ''}`}
            placeholder="Например: 15 000"
            value={values.obligations}
            onChange={handleChange('obligations')}
          />
          {errors.obligations && <div className="form-error">{errors.obligations}</div>}
          <div className="form-hint">Кредиты, ипотека, обязательные платежи</div>
        </div>

      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Сохранение...' : 'Сохранить профиль'}
      </button>
    </form>
  );
}

export default ProfileForm;
