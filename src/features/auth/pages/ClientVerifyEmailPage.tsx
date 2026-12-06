import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ClientAuthLayout } from '../components/ClientAuthLayout';
import { useOtpCountdown } from '../hooks/useOtpCountdown';
import { authApi } from '../services/authApi';
import { apiErrorMessage } from '@/api/axiosClient';
import { useToast } from '@/context/ToastContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function ClientVerifyEmailPage() {
  const email = useSearchParams()[0].get('email') || '';
  const minutes = useLocation().state?.minutes;
  const navigate = useNavigate();
  const { success } = useToast();
  const [otp, setOtp] = useState('');
  const { restart, canResend, secondsLeft } = useOtpCountdown();
  const verify = useMutation({
    mutationFn: () => authApi.verifyClientEmail(email, otp),
    onSuccess: () => {
      success('Email verified', 'You can now sign in.');
      navigate('/login', { replace: true });
    },
  });
  const resend = useMutation({
    mutationFn: () => authApi.resendClientOtp(email),
    onSuccess: () => {
      setOtp('');
      restart();
      success('Code sent', `Check ${email} for your new code.`);
    },
  });
  if (!email) return <Navigate to="/register" replace />;
  const busy = verify.isPending || resend.isPending;
  return (
    <ClientAuthLayout
      title="Verify your email"
      subtitle={`Enter the six-digit code sent to ${email}.`}
      footer={<Link to="/login">Back to sign in</Link>}
    >
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          resend.reset();
          verify.mutate();
        }}
      >
        <Input
          required
          label="Verification code"
          autoComplete="one-time-code"
          inputMode="numeric"
          pattern="[0-9]{6}"
          maxLength={6}
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
          helperText={typeof minutes === 'number' ? `Codes expire after ${minutes} minutes.` : undefined}
        />
        {(verify.isError || resend.isError) && (
          <p role="alert" className="text-red-700 text-sm">
            {apiErrorMessage(verify.error ?? resend.error)}
          </p>
        )}
        <Button
          className="w-full bg-legalBlue"
          disabled={busy || otp.length !== 6}
          isLoading={verify.isPending}
        >
          Verify email
        </Button>
        <button
          type="button"
          className="w-full text-sm text-legalBlue disabled:text-slate-500"
          disabled={busy || !canResend}
          onClick={() => {
            verify.reset();
            resend.mutate();
          }}
        >
          {canResend ? 'Resend code' : `Resend code in ${secondsLeft}s`}
        </button>
      </form>
    </ClientAuthLayout>
  );
}
