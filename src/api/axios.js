import axios from 'axios';
import { getToken, clearAuthData } from '../auth/auth';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  withCredentials: true, // IMPORTANT avec Sanctum
});

// Intercepteur pour ajouter automatiquement le token
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercepteur pour gérer les erreurs d'authentification
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearAuthData();
      // window.location.href = '/login'; // à activer si tu veux forcer la déconnexion
    }
    return Promise.reject(error);
  }
);

export default api;
