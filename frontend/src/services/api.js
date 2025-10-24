import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (userData) => api.post('/register', userData),
  login: (credentials) => api.post('/login', credentials),
};

export const dashboardAPI = {
  getDashboard: () => api.get('/dashboard'),
  addResumeScore: (data) => api.post('/resume-score', data),
  addAptitudeScore: (data) => api.post('/aptitude-score', data),
  addExperience: (data) => api.post('/experience', data),
  getExperiences: () => api.get('/experiences'),
  addMockInterview: (data) => api.post('/mock-interview', data),
};

export default api;