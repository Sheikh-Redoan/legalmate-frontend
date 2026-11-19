import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { MailCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { AuthSplitLayout } from '../../../components/layout/AuthSplitLayout';
import { Button } from '../../../components/ui/Button';

export const SolicitorResetSentPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || 'your email address';

  return (
    <AuthSplitLayout
      title="Check Your Email"
      subtitle={`We have dispatched password reset instructions to ${email}.`}
      heroBadge="Reset Link Sent"
      heroHeading="Check your inbox to create your new password."
      heroDescription="Click the link inside the email to choose a new password. If you don't receive an email within 2 minutes, check your spam or junk folder."
    >
      <div className="space-y-6 text-center py-4">
        <div className="w-16 h-16 bg-blue-50 text-brand-700 rounded-2xl flex items-center justify-center mx-auto">
          <MailCheck className="w-8 h-8" />
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
          Please check your inbox at <strong className="text-slate-900">{email}</strong> and follow the secure link to set your new password.
        </p>

        <div className="pt-2">
          <Link to="/solicitor/reset-password">
            <Button variant="outline" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Simulate Password Reset Link
            </Button>
          </Link>
        </div>

        <div className="pt-2">
          <Link
            to="/solicitor/login"
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Login</span>
          </Link>
        </div>
      </div>
    </AuthSplitLayout>
  );
};

export default SolicitorResetSentPage;
