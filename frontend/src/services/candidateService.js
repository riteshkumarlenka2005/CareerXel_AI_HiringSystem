import api from '../api/axios';

const candidateService = {
    getAll: () => api.get('/candidates'),
    getById: (id) => api.get(`/candidates/${id}`),
    create: (data) => api.post('/candidates', data),
    update: (id, data) => api.put(`/candidates/${id}`, data),
    delete: (id) => api.delete(`/candidates/${id}`),
};

export default candidateService;
