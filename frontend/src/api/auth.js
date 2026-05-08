import api from './client';

/**
 * API методы для авторизации
 */
const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login:    (data) => api.post('/auth/login', data),
  getMe:    ()     => api.get('/auth/me')
};

export default authAPI;
