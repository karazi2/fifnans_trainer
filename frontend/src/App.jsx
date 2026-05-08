import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/common/PrivateRoute';
import Header from './components/common/Header';

// Страницы
import HomePage        from './pages/HomePage';
import LoginPage       from './pages/LoginPage';
import RegisterPage    from './pages/RegisterPage';
import ProfilePage     from './pages/ProfilePage';
import ScenariosPage   from './pages/ScenariosPage';
import ScenarioDetail  from './pages/ScenarioDetailPage';
import ResultsPage     from './pages/ResultsPage';
import ComparePage     from './pages/ComparePage';

/**
 * Корневой компонент приложения.
 * Настраивает провайдер авторизации и маршрутизацию.
 */
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <main>
          <Routes>
            {/* Публичные маршруты */}
            <Route path="/"          element={<HomePage />} />
            <Route path="/login"     element={<LoginPage />} />
            <Route path="/register"  element={<RegisterPage />} />

            {/* Защищённые маршруты (требуют авторизации) */}
            <Route path="/profile"   element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
            <Route path="/scenarios" element={<PrivateRoute><ScenariosPage /></PrivateRoute>} />
            <Route path="/scenarios/:id" element={<PrivateRoute><ScenarioDetail /></PrivateRoute>} />
            <Route path="/scenarios/:id/results" element={<PrivateRoute><ResultsPage /></PrivateRoute>} />
            <Route path="/compare"   element={<PrivateRoute><ComparePage /></PrivateRoute>} />

            {/* Редирект для несуществующих путей */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
