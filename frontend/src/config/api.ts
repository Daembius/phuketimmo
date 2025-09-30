// API Configuration
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const API_ENDPOINTS = {
  properties: '/api/properties',
  auth: '/api/auth',
  login: '/api/auth/login',
  register: '/api/auth/register',
  me: '/api/auth/me',
  upload: '/api/upload',
  changePassword: '/api/change-password',
};

export const getApiUrl = (endpoint: string): string => {
  return `${API_BASE_URL}${endpoint}`;
};

export const getImageUrl = (path: string): string => {
  if (path.startsWith('http')) {
    return path;
  }
  return `${API_BASE_URL}${path}`;
};
