import api from '../api/axios';

const matchingService = {
    // POST /api/matching/:jobId — Run matching
    runMatching: (jobId) => api.post(`/matching/${jobId}`),

    // GET /api/matching/:jobId — Get stored results
    getResults: (jobId) => api.get(`/matching/${jobId}`),
};

export default matchingService;
