import axios, { AxiosError } from 'axios';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://legalmate.jammersguild.com',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: true, // For Laravel Sanctum session cookies & CSRF
});

// Request interceptor: attach Bearer token if present
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('legalmate_auth_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: parse Laravel API response formats & errors
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; errors?: Record<string, string[]> }>) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('legalmate_auth_token');
      if (
        !window.location.pathname.includes('/login') &&
        !window.location.pathname.includes('/solicitor/login')
      ) {
        window.location.href = '/login';
      }
    }

    if (error.response?.status === 422) {
      const validationErrors = error.response.data?.errors;
      return Promise.reject({
        isValidationError: true,
        message: error.response.data?.message || 'Validation failed',
        errors: validationErrors,
      });
    }

    return Promise.reject(error);
  }
);
