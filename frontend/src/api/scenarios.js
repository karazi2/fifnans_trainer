import api from './client';

/**
 * API методы для работы со сценариями
 */
const scenariosAPI = {
  getAll:     ()          => api.get('/scenarios'),
  getById:    (id)        => api.get(`/scenarios/${id}`),
  create:     (data)      => api.post('/scenarios', data),
  update:     (id, data)  => api.put(`/scenarios/${id}`, data),
  delete:     (id)        => api.delete(`/scenarios/${id}`),
  calculate:  (id)        => api.post(`/scenarios/${id}/calculate`),
  getResults: (id)        => api.get(`/scenarios/${id}/results`)
};

export default scenariosAPI;
