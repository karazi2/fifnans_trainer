import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Главная страница — лендинг сервиса
 */
function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div>
      {/* Hero-секция */}
      <section style={styles.hero}>
        <div className="container">
          <div style={styles.heroContent}>
            <div style={styles.badge}>Финансовое планирование</div>
            <h1 style={styles.heroTitle}>
              Принимайте взвешенные<br />финансовые решения
            </h1>
            <p style={styles.heroText}>
              Моделируйте финансовые сценарии, анализируйте последствия
              своих решений и планируйте будущее с уверенностью.
            </p>
            <div style={styles.heroBtns}>
              {isAuthenticated ? (
                <>
                  <Link to="/scenarios" className="btn btn-primary btn-lg">Мои сценарии</Link>
                  <Link to="/profile"   className="btn btn-outline btn-lg">Мой профиль</Link>
                </>
              ) : (
                <>
                  <Link to="/register" className="btn btn-primary btn-lg">Начать бесплатно</Link>
                  <Link to="/login"    className="btn btn-outline btn-lg">Войти</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Возможности */}
      <section style={styles.features}>
        <div className="container">
          <h2 style={styles.sectionTitle}>Что умеет тренажёр</h2>
          <div className="grid grid-3" style={{ gap: '1.5rem' }}>
            {[
              {
                icon: '📊',
                title: 'Финансовый профиль',
                desc: 'Введите свои доходы, расходы, накопления и обязательства — получите точную картину вашего финансового положения.'
              },
              {
                icon: '🔀',
                title: 'Сценарное моделирование',
                desc: 'Создавайте базовые и альтернативные сценарии. Меняйте параметры и мгновенно видьте результат расчётов.'
              },
              {
                icon: '📈',
                title: 'Наглядные графики',
                desc: 'Динамика накоплений, баланс доходов и расходов — всё представлено в виде понятных интерактивных графиков.'
              },
              {
                icon: '⚖️',
                title: 'Сравнение сценариев',
                desc: 'Сравнивайте базовый и альтернативный сценарии в одном окне — оценивайте разницу в ключевых показателях.'
              },
              {
                icon: '💾',
                title: 'Сохранение и история',
                desc: 'Все сценарии сохраняются в вашем личном кабинете. Возвращайтесь к ним и пересчитывайте при необходимости.'
              },
              {
                icon: '🎯',
                title: 'Ключевые показатели',
                desc: 'Финансовый баланс, уровень сбережений, прогноз накоплений — рассчитываются автоматически по вашим данным.'
              }
            ].map((f) => (
              <div key={f.title} className="card" style={styles.featureCard}>
                <div style={styles.featureIcon}>{f.icon}</div>
                <h3 style={styles.featureTitle}>{f.title}</h3>
                <p style={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Шаги */}
      <section style={styles.steps}>
        <div className="container">
          <h2 style={styles.sectionTitle}>Как это работает</h2>
          <div style={styles.stepsGrid}>
            {[
              { num: '1', text: 'Зарегистрируйтесь и создайте финансовый профиль' },
              { num: '2', text: 'Создайте базовый сценарий на основе ваших данных' },
              { num: '3', text: 'Создайте альтернативный сценарий с изменёнными параметрами' },
              { num: '4', text: 'Запустите расчёт и проанализируйте результаты' }
            ].map((s) => (
              <div key={s.num} style={styles.step}>
                <div style={styles.stepNum}>{s.num}</div>
                <p style={styles.stepText}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {!isAuthenticated && (
        <section style={styles.cta}>
          <div className="container" style={{ textAlign: 'center' }}>
            <h2 style={{ ...styles.sectionTitle, color: '#fff' }}>Готовы начать?</h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '2rem' }}>
              Регистрация занимает меньше минуты
            </p>
            <Link to="/register" className="btn btn-lg" style={{ background: '#fff', color: '#2563eb' }}>
              Создать аккаунт
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

const styles = {
  hero: { background: 'linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)', padding: '5rem 0 4rem' },
  heroContent: { maxWidth: '640px' },
  badge: { display: 'inline-block', background: '#dbeafe', color: '#2563eb', borderRadius: '9999px', padding: '0.25rem 0.875rem', fontSize: '0.8125rem', fontWeight: '600', marginBottom: '1.25rem' },
  heroTitle: { fontSize: '2.75rem', fontWeight: '800', color: '#111827', lineHeight: '1.2', marginBottom: '1.25rem' },
  heroText: { fontSize: '1.0625rem', color: '#4b5563', lineHeight: '1.7', marginBottom: '2rem' },
  heroBtns: { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
  features: { padding: '5rem 0', background: '#fff' },
  sectionTitle: { fontSize: '1.875rem', fontWeight: '700', color: '#111827', textAlign: 'center', marginBottom: '2.5rem' },
  featureCard: { textAlign: 'center' },
  featureIcon: { fontSize: '2.25rem', marginBottom: '0.875rem' },
  featureTitle: { fontSize: '1.0625rem', fontWeight: '600', color: '#111827', marginBottom: '0.5rem' },
  featureDesc: { fontSize: '0.875rem', color: '#6b7280', lineHeight: '1.65' },
  steps: { padding: '5rem 0', background: '#f9fafb' },
  stepsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' },
  step: { textAlign: 'center' },
  stepNum: { width: '48px', height: '48px', background: '#2563eb', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: '700', margin: '0 auto 0.875rem' },
  stepText: { fontSize: '0.9375rem', color: '#374151', lineHeight: '1.5' },
  cta: { padding: '5rem 0', background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)' }
};

export default HomePage;
