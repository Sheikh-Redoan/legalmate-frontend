import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserSession } from '../types/auth.types';

interface AuthState {
  user: UserSession | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: UserSession, token: string) => void;
  logout: () => void;
  updateUser: (partial: Partial<UserSession>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: (user, token) => {
        localStorage.setItem('legalmate_auth_token', token);
        set({ user, token, isAuthenticated: true });
      },

      logout: () => {
        localStorage.removeItem('legalmate_auth_token');
        set({ user: null, token: null, isAuthenticated: false });
      },

      updateUser: (partial) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...partial } : null,
        }));
      },
    }),
    {
      name: 'legalmate_auth_session',
      onRehydrateStorage: () => (state) => {
        if (state?.token === 'mock-client-jwt-token-9988' || state?.token === 'mock-lawyer-jwt-token-4411') state.logout();
      },
    }
  )
);
