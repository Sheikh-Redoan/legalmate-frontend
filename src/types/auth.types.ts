export type UserRole = 'client' | 'lawyer' | 'admin';

export interface UserSession {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  role: UserRole;
  avatarInitials: string;
  isSraVerified?: boolean;
  sraNumber?: string;
  firmName?: string;
  onboardingCompleted?: boolean;
}

export interface ClientLoginPayload {
  email: string;
  password: string;
}

export interface ClientRegisterPayload extends ClientLoginPayload {
  name: string;
  phone: string;
  password_confirmation: string;
}

export interface SolicitorRegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  sraNumber: string;
  firmName: string;
  password: string;
  termsAccepted: boolean;
}

export interface SolicitorLoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface SolicitorOtpPayload {
  email: string;
  otp: string;
}

export interface AuthResponse {
  user: UserSession;
  token: string;
  expiresIn?: number;
}
