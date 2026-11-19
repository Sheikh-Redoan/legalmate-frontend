import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, ArrowLeft, ArrowRight } from 'lucide-react';
import { AuthSplitLayout } from '../../../components/layout/AuthSplitLayout';
import {
  solicitorForgotPasswordSchema,
  SolicitorForgotPasswordFormValues,
} from '../validation/solicitorAuthSchemas';
import { authApi } from '../services/authApi';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';

export const SolicitorForgotPasswordPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SolicitorForgotPasswordFormValues>({
    resolver: zodResolver(solicitorForgotPasswordSchema),
  });

  const onSubmit = async (data: SolicitorForgotPasswordFormValues) => {
    try {
      setLoading(true);
      await authApi.forgotPassword(data.email);
      navigate(`/solicitor/reset-sent?email=${encodeURIComponent(data.email)}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitLayout
      title="Reset Password"
      subtitle="Enter your registered work email address and we will dispatch a secure password reset link."
      heroBadge="Account Recovery"
      heroHeading="Keep your practitioner credentials secure."
      heroDescription="For security, password reset links expire after 30 minutes and can only be used once."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Work Email Address"
          type="email"
          placeholder="name@firmname.co.uk"
          leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
          error={errors.email?.message}
          {...register('email')}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full font-bold mt-2"
          isLoading={loading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Send Reset Link
        </Button>

        <div className="pt-2 text-center">
          <Link
            to="/solicitor/login"
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Solicitor Login</span>
          </Link>
        </div>
      </form>
    </AuthSplitLayout>
  );
};

export default SolicitorForgotPasswordPage;
