import { z } from 'zod';
import { apiClient, apiErrorMessage } from '@/api/axiosClient';
import { ENDPOINTS } from '@/api/endpoints';
import type { AuthResponse, ClientLoginPayload, ClientRegisterPayload, SolicitorOtpPayload, SolicitorRegisterPayload } from '@/types/auth.types';
import { getInitials } from '@/utils/formatters';

const paths = ENDPOINTS.AUTH;
const result = z.object({ success: z.boolean() });
async function authPost(path: string, body: object, allowTokenOnly = false) {
  const { data } = await apiClient.post<unknown>(path, body, { withCredentials: false });
  const response = result.safeParse(data);
  if (allowTokenOnly && z.object({ token: tokenSchema, success: z.undefined().optional() }).safeParse(data).success) return data;
  if (!response.success) throw new Error('Unexpected authentication response. Please try again.');
  if (!response.data.success) throw new Error(apiErrorMessage(data));
  return data;
}

async function register(payload: ClientRegisterPayload | SolicitorRegisterPayload, role: 'user' | 'solicitor') {
  const response = await authPost(paths.CLIENT_REGISTER, { ...payload, role });
  const parsed = z.object({ data: z.object({ email: z.email(), expires_in_minutes: z.number() }) }).safeParse(response);
  if (!parsed.success) throw new Error('The server did not return email verification details.');
  return parsed.data.data;
}

const tokenSchema = z.string().trim().min(1);
const userSchema = z.object({
  id: z.union([z.number(), z.string().min(1)]), role: z.string(),
  name: z.string().trim().min(1), email: z.email(), phone: z.string().nullish(),
  firm_name: z.string().nullish(), sra_number: z.string().nullish(),
});

function readSession(response: unknown, expected: 'user' | 'solicitor'): AuthResponse {
  const parsed = z.object({ token: tokenSchema, user: userSchema }).safeParse(response);
  if (!parsed.success) throw new Error('The server did not return a valid user session.');
  const { user, token } = parsed.data;
  if (user.role !== expected) throw new Error(expected === 'user'
    ? 'Please use the separate solicitor sign in.' : 'A solicitor account is required.');
  return { token, user: {
    id: String(user.id), role: expected === 'user' ? 'client' : 'lawyer', name: user.name,
    email: user.email, phone: user.phone ?? undefined, avatarInitials: getInitials(user.name),
    ...(expected === 'solicitor' && { firmName: user.firm_name ?? undefined, sraNumber: user.sra_number ?? undefined }),
  } };
}

const currentUser = z.union([
  userSchema,
  z.object({ user: userSchema }).transform((r) => r.user),
  z.object({ data: userSchema }).transform((r) => r.data),
  z.object({ data: z.object({ user: userSchema }) }).transform((r) => r.data.user),
]);

async function solicitorSession(response: unknown) {
  const tokenOnly = z.object({ token: tokenSchema, user: z.undefined().optional() }).safeParse(response);
  if (!tokenOnly.success) return readSession(response, 'solicitor');

  const { token } = tokenOnly.data;
  const { data } = await apiClient.get<unknown>(paths.ME, {
    headers: { Authorization: `Bearer ${token}` }, withCredentials: false,
  });
  if (result.safeParse(data).data?.success === false) throw new Error(apiErrorMessage(data));
  const identity = currentUser.safeParse(data);
  if (!identity.success) throw new Error('The server did not return a valid solicitor identity.');
  return readSession({ token, user: identity.data }, 'solicitor');
}

export const authApi = {
  registerClient: (payload: ClientRegisterPayload) => register(payload, 'user'),
  verifyClientEmail: (email: string, otp: string) => authPost(paths.CLIENT_VERIFY_EMAIL, { email, otp }),
  resendClientOtp: (email: string) => authPost(paths.CLIENT_RESEND_OTP, { email }),
  loginClient: async (payload: ClientLoginPayload) => readSession(await authPost(paths.CLIENT_LOGIN, payload), 'user'),

  registerSolicitor: (payload: SolicitorRegisterPayload) => register(payload, 'solicitor'),
  verifySolicitorOtp: async (payload: SolicitorOtpPayload) => solicitorSession(await authPost(paths.CLIENT_VERIFY_EMAIL, payload, true)),
  resendSolicitorOtp: (email: string) => authPost(paths.CLIENT_RESEND_OTP, { email }),
  loginSolicitor: async (payload: ClientLoginPayload) => solicitorSession(await authPost(paths.CLIENT_LOGIN, payload, true)),
  forgotPassword: (email: string) => authPost('/api/forgot-password', { email }),
  verifyResetOtp: (payload: SolicitorOtpPayload) => authPost('/api/verify-reset-otp', payload),
  resetPassword: (payload: SolicitorOtpPayload & { password: string; password_confirmation: string }) =>
    authPost('/api/reset-password', payload),
};
