import axios from 'axios';

/**
 * Базовый экземпляр axios.
 * Вынесен в отдельный файл, чтобы избежать циклических импортов
 * между index.js и модулями auth/profile/scenarios.
 */
const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
});

// Interceptor запроса — добавляем JWT-токен
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor ответа — при 401 очищаем сессию
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
