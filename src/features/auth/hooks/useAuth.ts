import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../stores/useAuthStore';
import { authApi } from '../services/authApi';
import { useToast } from '../../../context/ToastContext';
import {
  SolicitorLoginPayload,
  SolicitorOtpPayload,
  SolicitorRegisterPayload,
} from '../../../types/auth.types';

export function useAuth() {
  const { user, token, isAuthenticated, login, logout } = useAuthStore();
  const { success, error } = useToast();
  const navigate = useNavigate();

  const handleSolicitorRegister = async (payload: SolicitorRegisterPayload) => {
    try {
      await authApi.registerSolicitor(payload);
      success('Account Created', 'Please verify your work email address with the 6-digit code.');
      navigate(`/solicitor/verify-otp?email=${encodeURIComponent(payload.email)}`);
    } catch (err: any) {
      error('Registration Error', err.message || 'Unable to register firm profile.');
      throw err;
    }
  };

  const handleSolicitorVerifyOtp = async (payload: SolicitorOtpPayload) => {
    try {
      const { user, token } = await authApi.verifySolicitorOtp(payload);
      login(user, token);
      navigate('/solicitor/email-verified');
    } catch (err: any) {
      error('Invalid Code', 'The 6-digit code is incorrect or expired.');
      throw err;
    }
  };

  const handleSolicitorLogin = async (payload: SolicitorLoginPayload) => {
    try {
      const { user, token } = await authApi.loginSolicitor(payload);
      login(user, token);
      success('Welcome back', `Signed in as ${user.name}`);
      navigate('/lawyer/dashboard');
    } catch (err: any) {
      error('Login Failed', 'Incorrect email address or password.');
      throw err;
    }
  };

  return {
    user,
    token,
    isAuthenticated,
    logout,
    handleSolicitorRegister,
    handleSolicitorVerifyOtp,
    handleSolicitorLogin,
  };
}
