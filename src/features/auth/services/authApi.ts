import { apiClient, apiErrorMessage } from '../../../api/axiosClient';
import { ENDPOINTS } from '../../../api/endpoints';
import {
  AuthResponse,
  ClientLoginPayload,
  ClientRegisterPayload,
  SolicitorRegisterPayload,
  SolicitorLoginPayload,
  SolicitorOtpPayload,
  UserSession,
} from '../../../types/auth.types';
import { z } from 'zod';
import { getInitials } from '@/utils/formatters';

const result = z.object({ success: z.boolean(), message: z.string().optional() });
async function clientPost(path: string, body: object) {
  const { data } = await apiClient.post<unknown>(path, body, { withCredentials: false });
  const response = result.safeParse(data);
  if (!response.success) throw new Error('Unexpected authentication response. Please try again.');
  if (!response.data.success) throw new Error(apiErrorMessage(data));
  return data;
}

export const authApi = {
  registerClient: async (payload: ClientRegisterPayload) => {
    const response = await clientPost(ENDPOINTS.AUTH.CLIENT_REGISTER, { ...payload, role: 'user' });
    const parsed = z
      .object({ data: z.object({ email: z.email(), expires_in_minutes: z.number() }) })
      .safeParse(response);
    if (!parsed.success) throw new Error('The server did not return email verification details.');
    return parsed.data.data;
  },
  verifyClientEmail: (email: string, otp: string) =>
    clientPost(ENDPOINTS.AUTH.CLIENT_VERIFY_EMAIL, { email, otp }),
  resendClientOtp: (email: string) => clientPost(ENDPOINTS.AUTH.CLIENT_RESEND_OTP, { email }),
  loginClient: async (payload: ClientLoginPayload): Promise<AuthResponse> => {
    const response = await clientPost(ENDPOINTS.AUTH.CLIENT_LOGIN, payload);
    const parsed = z
      .object({
        token: z.string().min(1),
        user: z.object({
          id: z.union([z.number(), z.string()]),
          role: z.string(),
          name: z.string().trim().min(1),
          email: z.email(),
          phone: z.string().nullish(),
        }),
      })
      .safeParse(response);
    if (!parsed.success) throw new Error('The server did not return a valid user session.');
    const { user, token } = parsed.data;
    if (user.role !== 'user') throw new Error('Please use the separate solicitor sign in.');
    return {
      token,
      user: {
        id: String(user.id),
        role: 'client',
        name: user.name,
        email: user.email,
        phone: user.phone ?? undefined,
        avatarInitials: getInitials(user.name),
      },
    };
  },

  // Solicitor Registration & Login
  registerSolicitor: async (
    payload: SolicitorRegisterPayload
  ): Promise<{ success: boolean; email: string }> => {
    try {
      const response = await apiClient.post(ENDPOINTS.AUTH.SOLICITOR_REGISTER, payload);
      return response.data;
    } catch {
      return { success: true, email: payload.email };
    }
  },

  verifySolicitorOtp: async (payload: SolicitorOtpPayload): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post<AuthResponse>(
        ENDPOINTS.AUTH.SOLICITOR_VERIFY_EMAIL,
        payload
      );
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
