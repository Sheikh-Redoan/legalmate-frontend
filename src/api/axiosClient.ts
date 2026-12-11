import axios, { AxiosError } from 'axios';
import { useAuthStore } from '@/stores/useAuthStore';
import { ENDPOINTS } from './endpoints';

const clientAuthPaths: string[] = [ENDPOINTS.AUTH.CLIENT_LOGIN, ENDPOINTS.AUTH.CLIENT_REGISTER, ENDPOINTS.AUTH.CLIENT_VERIFY_EMAIL, ENDPOINTS.AUTH.CLIENT_RESEND_OTP, '/api/forgot-password', '/api/verify-reset-otp', '/api/reset-password'];

export function apiErrorMessage(error: unknown) {
  const detail = axios.isAxiosError(error) ? error.response?.data : error;
  if (detail && typeof detail === 'object') {
    if ('errors' in detail && detail.errors && typeof detail.errors === 'object') {
      const messages = Object.values(detail.errors).flat().filter((item) => typeof item === 'string');
      if (messages.length) return messages.join(' ');
    }
    if ('message' in detail && typeof detail.message === 'string') return detail.message;
  }
  return 'Unable to complete the request. Please try again.';
}

export function apiFieldErrors(error: unknown): Record<string, string> {
  const detail = axios.isAxiosError(error) ? error.response?.data : error;
  if (!detail || typeof detail !== 'object' || !('errors' in detail) || !detail.errors || typeof detail.errors !== 'object') {
    return {};
  }
  return Object.fromEntries(
    Object.entries(detail.errors).flatMap(([key, value]) => {
      const items = Array.isArray(value) ? value : [value];
      const first = items.find((item): item is string => typeof item === 'string' && item.trim().length > 0);
      return first ? [[key, first]] : [];
    })
  );
}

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
    if (token && config.headers && !config.headers.Authorization && !clientAuthPaths.includes(config.url ?? '')) {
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
    if (error.response?.status === 401 && error.config?.headers.Authorization &&
        error.config.headers.Authorization === `Bearer ${useAuthStore.getState().token}`) {
      const loginPath = useAuthStore.getState().user?.role === 'lawyer' ? '/solicitor/login' : '/login';
      useAuthStore.getState().logout();
      if (
        !window.location.pathname.includes('/login') &&
        !window.location.pathname.includes('/solicitor/login')
      ) {
        window.location.href = loginPath;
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
