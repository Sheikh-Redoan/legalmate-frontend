import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { AuthSplitLayout } from '../../../components/layout/AuthSplitLayout';
import {
  solicitorResetPasswordSchema,
  SolicitorResetPasswordFormValues,
} from '../validation/solicitorAuthSchemas';
import { PasswordFieldWithToggle } from '../components/PasswordFieldWithToggle';
import { PasswordRequirementList } from '../components/PasswordRequirementList';
import { Button } from '../../../components/ui/Button';
import { useToast } from '../../../context/ToastContext';

export const SolicitorNewPasswordPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { success } = useToast();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SolicitorResetPasswordFormValues>({
    resolver: zodResolver(solicitorResetPasswordSchema),
  });

  const passwordValue = watch('password') || '';

  const onSubmit = async () => {
    try {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 800));
      success('Password Updated', 'Your new password has been saved. Please sign in.');
      navigate('/solicitor/login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitLayout
      title="Create New Password"
      subtitle="Your new password must satisfy our strong security criteria to protect client confidentiality."
      heroBadge="Secure Reset"
      heroHeading="Set a secure password for your law practice portal."
      heroDescription="Once updated, you can immediately access your dashboard with your new credentials."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <PasswordFieldWithToggle
          label="New Password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password')}
        />

        <PasswordFieldWithToggle
          label="Confirm New Password"
          placeholder="••••••••"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <PasswordRequirementList value={passwordValue} />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full font-bold mt-2"
          isLoading={loading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Save New Password & Sign In
        </Button>
      </form>
    </AuthSplitLayout>
  );
};

export default SolicitorNewPasswordPage;
