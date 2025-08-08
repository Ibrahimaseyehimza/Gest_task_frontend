// Récupère le token depuis le localStorage
export function getToken() {
  return localStorage.getItem('token');
}

export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// Sauvegarde user + token dans localStorage
export function saveAuthData(user, token) {
  localStorage.setItem('user', JSON.stringify(user));
  localStorage.setItem('token', token);
}

// Supprime les données d’authentification du localStorage
export function clearAuthData() {
  localStorage.removeItem('user');
  localStorage.removeItem('token');
}

// Configure axios (instance) pour envoyer le token automatiquement
export function setupAxiosAuth(apiInstance) {
  apiInstance.interceptors.request.use(config => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
}
