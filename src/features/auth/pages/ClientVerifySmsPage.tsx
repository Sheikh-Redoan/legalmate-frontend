import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { AuthSplitLayout } from '../../../components/layout/AuthSplitLayout';
import { OtpInput } from '../../../components/domain/OtpInput';
import { ResendTimer } from '../components/ResendTimer';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../../../components/ui/Button';

export const ClientVerifySmsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const phone = searchParams.get('phone') || '07123 456789';
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const { handleClientVerifySms, handleClientLoginSendSms } = useAuth();

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) {
      setError(true);
      return;
    }
    try {
      setLoading(true);
      setError(false);
      await handleClientVerifySms({ phone, otp });
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    await handleClientLoginSendSms({ phone });
  };

  return (
    <AuthSplitLayout
      title="Verify Your Phone"
      subtitle={`Enter the 6-digit code sent to ${phone} to complete your sign in.`}
      heroBadge="Secure Verification"
      heroHeading="Your privacy and client confidentiality are strictly protected."
      heroDescription="All messages and documents exchanged with your matched solicitors are transmitted through encrypted channels."
    >
      <form onSubmit={handleVerify} className="space-y-6">
        <div className="py-2">
          <OtpInput
            value={otp}
            onChange={(val) => {
              setOtp(val);
              setError(false);
            }}
            error={error}
          />
          {error && (
            <p className="text-center text-xs text-red-600 mt-2 font-medium">
              Please enter the correct 6-digit verification code. (Hint: 123456)
            </p>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full font-bold"
          isLoading={loading}
          disabled={otp.length < 6}
        >
          Verify & Sign In
        </Button>

        <ResendTimer onResend={handleResend} />

        <div className="pt-2 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Use a different phone number</span>
          </Link>
        </div>
      </form>
    </AuthSplitLayout>
  );
};

export default ClientVerifySmsPage;
