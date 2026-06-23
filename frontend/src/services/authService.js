import api from './api.js';

export const authService = {
  register: (username, email, password) => {
    return api.post('/auth/register', { username, email, password });
  },
  
  login: (email, password) => {
    return api.post('/auth/login', { email, password });
  },
  
  getMe: () => {
    return api.get('/auth/me');
  },
  
  updateStats: (score, totalQuestions) => {
    return api.put('/auth/stats', { score, totalQuestions });
  }
};