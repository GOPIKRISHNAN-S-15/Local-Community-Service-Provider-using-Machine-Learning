import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Add this to include cookies in requests
});

// Provider endpoints
export const getProviders = (params) => api.get('/providers', { params });
export const getProvider = (id) => api.get(`/providers/${id}`);
export const createProvider = (data) => api.post('/providers', data);
export const registerProvider = (data) => api.post('/provider/register', data);
export const getServiceTypes = () => api.get('/service-types');

// User endpoints
export const getUsers = () => api.get('/users');
export const getUser = (id) => api.get(`/users/${id}`);
export const createUser = (data) => api.post('/users', data);

// Review endpoints
export const getReviews = (params) => api.get('/reviews', { params });
export const createReview = (data) => api.post('/reviews', data);

// ML endpoints
export const classifyProvider = (data) => api.post('/classify_provider', data);
export const getRecommendations = (data) => api.post('/recommend_providers', data);
export const analyzeReview = (data) => api.post('/analyze_review', data);
export const getProviderSentimentSummary = (providerId) => 
  api.get(`/provider/${providerId}/sentiment_summary`);

// Statistics
export const getStatistics = () => api.get('/stats');

// Interactions
export const trackInteraction = (data) => api.post('/interactions', data);

export default api;