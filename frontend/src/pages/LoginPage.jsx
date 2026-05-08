import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Страница входа
 */
function LoginPage() {
  const { login } = useAuth();
  const navigate  = useNavigate();

  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!values.email)    e.email    = 'Введите email';
    if (!values.password) e.password = 'Введите пароль';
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
      await login(values.email, values.password);
      navigate('/scenarios');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Ошибка входа. Попробуйте ещё раз.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div className="card" style={styles.card}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={styles.title}>Вход в систему</h1>
          <p style={styles.subtitle}>Введите данные вашего аккаунта</p>
        </div>

        {serverError && <div className="alert alert-error">{serverError}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className={`form-control${errors.email ? ' error' : ''}`}
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange('email')}
              autoComplete="email"
            />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Пароль</label>
            <input
              type="password"
              className={`form-control${errors.password ? ' error' : ''}`}
              placeholder="Введите пароль"
              value={values.password}
              onChange={handleChange('password')}
              autoComplete="current-password"
            />
            {errors.password && <div className="form-error">{errors.password}</div>}
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading}>
            {loading ? 'Вход...' : 'Войти'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
          Нет аккаунта?{' '}
          <Link to="/register" style={{ fontWeight: '500' }}>Зарегистрируйтесь</Link>
        </div>

        <div className="divider" />
        <div style={{ textAlign: 'center', fontSize: '0.8125rem', color: '#9ca3af' }}>
          Демо: demo@example.com / demo1234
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

export default LoginPage;
