import api from './client';

/**
 * API методы для работы с финансовым профилем
 */
const profileAPI = {
  getProfile:    ()           => api.get('/profile'),
  createProfile: (data)       => api.post('/profile', data),
  updateProfile: (id, data)   => api.put(`/profile/${id}`, data)
};

export default profileAPI;
