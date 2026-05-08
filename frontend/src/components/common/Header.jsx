import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * Шапка приложения с навигацией
 */
function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <header style={styles.header}>
      <div className="container" style={styles.inner}>
        {/* Логотип */}
        <Link to="/" style={styles.logo}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
            <polyline points="16 7 22 7 22 13" />
          </svg>
          <span>Финансовый тренажёр</span>
        </Link>

        {/* Десктоп-навигация */}
        <nav style={styles.nav}>
          {isAuthenticated ? (
            <>
              <Link to="/profile"   style={isActive('/profile')   ? {...styles.navLink, ...styles.navLinkActive} : styles.navLink}>Мой профиль</Link>
              <Link to="/scenarios" style={isActive('/scenarios')  ? {...styles.navLink, ...styles.navLinkActive} : styles.navLink}>Сценарии</Link>
              <Link to="/compare"   style={isActive('/compare')    ? {...styles.navLink, ...styles.navLinkActive} : styles.navLink}>Сравнение</Link>
              <div style={styles.userBlock}>
                <span style={styles.userName}>{user?.name}</span>
                <button onClick={handleLogout} className="btn btn-secondary btn-sm">Выйти</button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login"    className="btn btn-outline btn-sm">Войти</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Регистрация</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

const styles = {
  header: {
    background: '#fff',
    borderBottom: '1px solid #e5e7eb',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxShadow: '0 1px 3px rgba(0,0,0,0.07)'
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '64px'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: '700',
    fontSize: '1.0625rem',
    color: '#111827',
    textDecoration: 'none'
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  navLink: {
    padding: '0.375rem 0.75rem',
    borderRadius: '6px',
    color: '#4b5563',
    fontSize: '0.875rem',
    fontWeight: '500',
    textDecoration: 'none',
    transition: 'background 0.15s'
  },
  navLinkActive: {
    background: '#eff6ff',
    color: '#2563eb'
  },
  userBlock: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginLeft: '0.5rem',
    paddingLeft: '0.75rem',
    borderLeft: '1px solid #e5e7eb'
  },
  userName: {
    fontSize: '0.875rem',
    color: '#374151',
    fontWeight: '500'
  }
};

export default Header;
