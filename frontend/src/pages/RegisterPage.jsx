import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Страница регистрации
 */
function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [values, setValues]     = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors]     = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading]   = useState(false);

  const validate = () => {
    const e = {};
    if (!values.name.trim())              e.name     = 'Введите имя';
    if (!values.email)                    e.email    = 'Введите email';
    else if (!/\S+@\S+\.\S+/.test(values.email)) e.email = 'Некорректный email';
    if (!values.password)                 e.password = 'Введите пароль';
    else if (values.password.length < 6)  e.password = 'Минимум 6 символов';
    if (values.password !== values.confirm) e.confirm = 'Пароли не совпадают';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: '' }));
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await register(values.name, values.email, values.password);
      navigate('/profile');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Ошибка регистрации. Попробуйте ещё раз.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div className="card" style={styles.card}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={styles.title}>Создать аккаунт</h1>
          <p style={styles.subtitle}>Начните планировать финансы прямо сейчас</p>
        </div>

        {serverError && <div className="alert alert-error">{serverError}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Ваше имя</label>
            <input
              type="text"
              className={`form-control${errors.name ? ' error' : ''}`}
              placeholder="Иван Иванов"
              value={values.name}
              onChange={handleChange('name')}
            />
            {errors.name && <div className="form-error">{errors.name}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className={`form-control${errors.email ? ' error' : ''}`}
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange('email')}
            />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Пароль</label>
            <input
              type="password"
              className={`form-control${errors.password ? ' error' : ''}`}
              placeholder="Минимум 6 символов"
              value={values.password}
              onChange={handleChange('password')}
            />
            {errors.password && <div className="form-error">{errors.password}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Подтвердите пароль</label>
            <input
              type="password"
              className={`form-control${errors.confirm ? ' error' : ''}`}
              placeholder="Повторите пароль"
              value={values.confirm}
              onChange={handleChange('confirm')}
            />
            {errors.confirm && <div className="form-error">{errors.confirm}</div>}
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading}>
            {loading ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
          Уже есть аккаунт?{' '}
          <Link to="/login" style={{ fontWeight: '500' }}>Войти</Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page:  { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 64px)', padding: '2rem 1rem', background: '#f9fafb' },
  card:  { width: '100%', maxWidth: '420px', padding: '2.5rem' },
  title: { fontSize: '1.625rem', fontWeight: '700', color: '#111827', marginBottom: '0.375rem' },
  subtitle: { fontSize: '0.9375rem', color: '#6b7280' }
};

export default RegisterPage;
