import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import { AuthSplitLayout } from '../../../components/layout/AuthSplitLayout';
import { OtpInput } from '../../../components/domain/OtpInput';
import { ResendTimer } from '../components/ResendTimer';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../../../components/ui/Button';

export const SolicitorVerifyOtpPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || 'solicitor@lawfirm.co.uk';
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const { handleSolicitorVerifyOtp } = useAuth();

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) {
      setError(true);
      return;
    }
    try {
      setLoading(true);
      setError(false);
      await handleSolicitorVerifyOtp({ email, otp });
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    // resend logic
  };

  return (
    <AuthSplitLayout
      title="Verify Work Email"
      subtitle={`We have dispatched a 6-digit security code to ${email}. Please enter it below to confirm your law firm domain.`}
      heroBadge="Domain Verification"
      heroHeading="Safeguarding professional legal communications."
      heroDescription="Email domain verification guarantees that only authorised practitioners and registered firm personnel can manage public pricing and client leads."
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
              Please enter the 6-digit code sent to your email. (Hint: 123456)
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
          Confirm Email & Continue
        </Button>

        <ResendTimer onResend={handleResend} />

        <div className="pt-2 text-center">
          <Link
            to="/solicitor/register"
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Use a different email address</span>
          </Link>
        </div>
      </form>
    </AuthSplitLayout>
  );
};

export default SolicitorVerifyOtpPage;
