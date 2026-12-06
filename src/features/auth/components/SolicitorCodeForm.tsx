import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/stores/useAuthStore';
import { useToast } from '@/context/ToastContext';
import { authApi } from '../services/authApi';
import { solicitorOtpSchema } from '../validation/solicitorAuthSchemas';
import { useOtpCountdown } from '../hooks/useOtpCountdown';
import { ClientAuthLayout } from './ClientAuthLayout';
import { AuthError } from './AuthError';

export function SolicitorCodeForm({ purpose }: { purpose: 'registration' | 'recovery' }) {
  const recovery = purpose === 'recovery';
  const start = recovery ? '/solicitor/forgot-password' : '/solicitor/register';
  const email = useSearchParams()[0].get('email') ?? '';
  const minutes = useLocation().state?.minutes;
  const navigate = useNavigate();
  const cache = useQueryClient();
  const { success } = useToast();
  const [otp, setOtp] = useState('');
  const { canResend, secondsLeft, restart } = useOtpCountdown();
  const verify = useMutation({
    mutationFn: async () => {
      const payload = { email, otp };
      if (recovery) {
        await authApi.verifyResetOtp(payload);
        // The final request needs the verified code; keep it out of URLs and browser storage.
        cache.setQueryData(['verified-reset-code', email], otp);
        navigate('/solicitor/new-password', { replace: true, state: { email } });
      } else {
        const { user, token } = await authApi.verifySolicitorOtp(payload);
        useAuthStore.getState().login(user, token);
        navigate('/solicitor/verified', { replace: true });
      }
    },
  });
  const resend = useMutation({
    mutationFn: () => recovery ? authApi.forgotPassword(email) : authApi.resendSolicitorOtp(email),
    onSuccess: () => { setOtp(''); restart(); success('Code sent', `Check ${email} for your new code.`); },
  });
  if (!solicitorOtpSchema.shape.email.safeParse(email).success) return <Navigate to={start} replace />;
  const busy = verify.isPending || resend.isPending;
  return (
    <ClientAuthLayout title={recovery ? 'Check your inbox' : 'Check your email'}
      subtitle={`Enter the six-digit ${recovery ? 'password reset' : 'verification'} code sent to ${email}.${typeof minutes === 'number' ? ` It expires in ${minutes} minutes.` : ''}`}
      footer={<Link to={start}>Use a different email address</Link>}>
      <form className="space-y-4" onSubmit={(event) => {
        event.preventDefault();
        if (!busy && otp.length === 6) { resend.reset(); verify.mutate(); }
      }}>
        <label className="block text-sm font-medium">
          Verification code
          <span className="relative mt-2 grid grid-cols-6 gap-2 rounded-lg focus-within:ring-2 focus-within:ring-legalBlue">
            {Array.from({ length: 6 }, (_, index) => (
              <span key={index} aria-hidden="true" className="grid h-12 place-items-center rounded-md border border-slate-300 text-xl">{otp[index]}</span>
            ))}
            <input required inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="[0-9]{6}"
              className="absolute inset-0 h-full w-full opacity-0" disabled={busy}
              value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} />
          </span>
        </label>
        <AuthError error={verify.error ?? resend.error} />
        <Button className="w-full bg-legalBlue" disabled={busy || otp.length !== 6} isLoading={verify.isPending}>
          {recovery ? 'Verify reset code' : 'Verify email'}
        </Button>
        <button type="button" className="w-full text-sm text-legalBlue disabled:text-slate-500" disabled={busy || !canResend}
          onClick={() => { verify.reset(); resend.mutate(); }}>
          {resend.isPending ? 'Sending…' : canResend ? 'Resend code' : `Resend code in ${secondsLeft}s`}
        </button>
      </form>
    </ClientAuthLayout>
  );
}
