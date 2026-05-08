import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { profileAPI } from '../api';
import ProfileForm from '../components/forms/ProfileForm';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { formatCurrency } from '../utils/formatters';

/**
 * Страница финансового профиля пользователя
 */
function ProfilePage() {
  const { user }  = useAuth();
  const [profile, setProfile]   = useState(null);
  const [loading, setLoading]   = useState(true);
  const [saving,  setSaving]    = useState(false);
  const [success, setSuccess]   = useState('');
  const [error,   setError]     = useState('');
  const [editing, setEditing]   = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const res = await profileAPI.getProfile();
      setProfile(res.data.data);
      if (!res.data.data) setEditing(true); // Если профиля нет — сразу показываем форму
    } catch (err) {
      setError('Не удалось загрузить профиль');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (data) => {
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      let res;
      if (profile) {
        res = await profileAPI.updateProfile(profile.id, data);
      } else {
        res = await profileAPI.createProfile(data);
      }
      setProfile(res.data.data);
      setSuccess('Профиль успешно сохранён');
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Ошибка сохранения профиля');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
      <LoadingSpinner text="Загружаем профиль..." />
    </div>
  );

  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      <div className="page-header">
        <h1 className="page-title">Финансовый профиль</h1>
        <p className="page-subtitle">Введите ваши текущие финансовые показатели</p>
      </div>

      {success && <div className="alert alert-success">{success}</div>}
      {error   && <div className="alert alert-error">{error}</div>}

      {/* Карточки текущего профиля */}
      {profile && !editing && (
        <>
          <div className="grid grid-4" style={{ gap: '1rem', marginBottom: '2rem' }}>
            <div className="metric-card">
              <div className="metric-label">Доход</div>
              <div className="metric-value positive">{formatCurrency(profile.total_income)}</div>
              <div style={{ fontSize: '0.8125rem', color: '#9ca3af', marginTop: '0.25rem' }}>
                / месяц
              </div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Расходы</div>
              <div className="metric-value negative">{formatCurrency(profile.total_expenses)}</div>
              <div style={{ fontSize: '0.8125rem', color: '#9ca3af', marginTop: '0.25rem' }}>
                / месяц
              </div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Накопления</div>
              <div className="metric-value">{formatCurrency(profile.savings)}</div>
              <div style={{ fontSize: '0.8125rem', color: '#9ca3af', marginTop: '0.25rem' }}>текущие</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Обязательства</div>
              <div className="metric-value negative">{formatCurrency(profile.obligations)}</div>
              <div style={{ fontSize: '0.8125rem', color: '#9ca3af', marginTop: '0.25rem' }}>
                / месяц
              </div>
            </div>
          </div>

          <button onClick={() => setEditing(true)} className="btn btn-primary">
            Редактировать профиль
          </button>
        </>
      )}

      {/* Форма редактирования */}
      {editing && (
        <div className="card" style={{ maxWidth: '720px' }}>
          <h2 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', color: '#111827' }}>
            {profile ? 'Редактировать профиль' : 'Создать финансовый профиль'}
          </h2>
          <ProfileForm
            initialData={profile}
            onSubmit={handleSubmit}
            loading={saving}
          />
          {profile && (
            <button onClick={() => setEditing(false)} className="btn btn-secondary" style={{ marginTop: '0.75rem' }}>
              Отмена
            </button>
          )}
        </div>
      )}

      {!profile && !editing && (
        <div className="alert alert-info">
          Финансовый профиль ещё не создан. Заполните форму выше, чтобы начать работу со сценариями.
        </div>
      )}
    </div>
  );
}

export default ProfilePage;
