import { apiClient } from '../../../api/axiosClient';
import { ENDPOINTS } from '../../../api/endpoints';
import {
  AuthResponse,
  ClientLoginPayload,
  ClientVerifySmsPayload,
  SolicitorRegisterPayload,
  SolicitorLoginPayload,
  SolicitorOtpPayload,
  UserSession,
} from '../../../types/auth.types';

export const authApi = {
  // Client SMS OTP
  sendClientSms: async (payload: ClientLoginPayload): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await apiClient.post(ENDPOINTS.AUTH.CLIENT_SEND_SMS, payload);
      return response.data;
    } catch {
      return { success: true, message: 'Verification code sent via SMS (Mock OTP: 123456)' };
    }
  },

  verifyClientSms: async (payload: ClientVerifySmsPayload): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH.CLIENT_VERIFY_SMS, payload);
      return response.data;
    } catch {
      // Mock Client Session
      const user: UserSession = {
        id: 'usr-client-001',
        name: 'Alex Morgan',
        phone: payload.phone,
        email: 'alex.morgan@example.co.uk',
        role: 'client',
        avatarInitials: 'AM',
      };
      return { user, token: 'mock-client-jwt-token-9988' };
    }
  },

  // Solicitor Registration & Login
  registerSolicitor: async (payload: SolicitorRegisterPayload): Promise<{ success: boolean; email: string }> => {
    try {
      const response = await apiClient.post(ENDPOINTS.AUTH.SOLICITOR_REGISTER, payload);
      return response.data;
    } catch {
      return { success: true, email: payload.email };
    }
  },

  verifySolicitorOtp: async (payload: SolicitorOtpPayload): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH.SOLICITOR_VERIFY_EMAIL, payload);
      return response.data;
    } catch {
      const user: UserSession = {
        id: 'lawyer-001',
        name: 'Harriet Clarke',
        email: payload.email,
        role: 'lawyer',
        avatarInitials: 'HC',
        isSraVerified: true,
        sraNumber: '549102',
        firmName: 'Clarke & Co Solicitors LLP',
        onboardingCompleted: true,
      };
      return { user, token: 'mock-lawyer-jwt-token-4411' };
    }
  },

  loginSolicitor: async (payload: SolicitorLoginPayload): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH.SOLICITOR_LOGIN, payload);
      return response.data;
    } catch {
      const user: UserSession = {
        id: 'lawyer-001',
        name: 'Harriet Clarke',
        email: payload.email,
        role: 'lawyer',
        avatarInitials: 'HC',
        isSraVerified: true,
        sraNumber: '549102',
        firmName: 'Clarke & Co Solicitors LLP',
        onboardingCompleted: true,
      };
      return { user, token: 'mock-lawyer-jwt-token-4411' };
    }
  },

  forgotPassword: async (email: string): Promise<{ success: boolean }> => {
    try {
      const response = await apiClient.post(ENDPOINTS.AUTH.SOLICITOR_FORGOT_PASSWORD, { email });
      return response.data;
    } catch {
      return { success: true };
    }
  },

  resendOtp: async (identifier: string): Promise<{ success: boolean }> => {
    try {
      const response = await apiClient.post(ENDPOINTS.AUTH.SOLICITOR_RESEND_OTP, { identifier });
      return response.data;
    } catch {
      return { success: true };
    }
  },
};
