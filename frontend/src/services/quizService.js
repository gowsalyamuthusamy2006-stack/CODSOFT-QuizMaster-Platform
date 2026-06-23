import api from './api.js';

export const quizService = {
  // Create a new quiz
  createQuiz: (quizData) => {
    return api.post('/quizzes', quizData);
  },

  // Get all quizzes with filters
  getQuizzes: (params = {}) => {
    return api.get('/quizzes', { params });
  },

  // Get single quiz by ID
  getQuizById: (id) => {
    return api.get(`/quizzes/${id}`);
  },

  // Update quiz
  updateQuiz: (id, quizData) => {
    return api.put(`/quizzes/${id}`, quizData);
  },

  // Delete quiz
  deleteQuiz: (id) => {
    return api.delete(`/quizzes/${id}`);
  },

  // Get my quizzes
  getMyQuizzes: () => {
    return api.get('/quizzes/my-quizzes');
  },

  // Generate AI quiz
  generateAIQuiz: (category) => {
    return api.post('/quizzes/generate-ai', { category });
  },

  // Submit quiz result
  submitResult: (resultData) => {
    return api.post('/results', resultData);
  },

  // Get my results
  getMyResults: () => {
    return api.get('/results/my-results');
  },

  // Get result by ID
  getResultById: (id) => {
    return api.get(`/results/${id}`);
  },

  // Get quiz statistics
  getQuizStats: (quizId) => {
    return api.get(`/results/quiz/${quizId}/stats`);
  },

  // Get leaderboard
  getLeaderboard: (limit = 10) => {
    return api.get('/leaderboard', { params: { limit } });
  },

  // Get user rank
  getUserRank: () => {
    return api.get('/leaderboard/rank');
  }
};