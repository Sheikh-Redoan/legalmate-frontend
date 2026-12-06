import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/context/ToastContext';
import { PasswordFieldWithToggle } from '../components/PasswordFieldWithToggle';
import { PasswordRequirementList } from '../components/PasswordRequirementList';
import { ClientAuthLayout } from '../components/ClientAuthLayout';
import { AuthError } from '../components/AuthError';
import { solicitorOtpSchema, solicitorResetPasswordSchema } from '../validation/solicitorAuthSchemas';
import { authApi } from '../services/authApi';

export function SolicitorNewPasswordPage() {
  const email = useLocation().state?.email;
  const cache = useQueryClient();
  const key = ['verified-reset-code', email];
  const [challenge] = useState(() => solicitorOtpSchema.safeParse({ email, otp: cache.getQueryData(key) }));
  const navigate = useNavigate();
  const { success } = useToast();
  const { register, handleSubmit, control, formState: { errors } } = useForm({ resolver: zodResolver(solicitorResetPasswordSchema) });
  const password = useWatch({ control, name: 'password', defaultValue: '' });
  const reset = useMutation({
    mutationFn: authApi.resetPassword,
    gcTime: 0,
    onSuccess: () => {
      cache.removeQueries({ queryKey: key, exact: true });
      success('Password updated', 'You can now sign in with your new password.');
      navigate('/solicitor/login', { replace: true });
    },
  });
  if (!challenge.success) return <Navigate to="/solicitor/forgot-password" replace />;
  return (
    <ClientAuthLayout title="Choose a New Password"
      footer={<Link to="/solicitor/forgot-password">Request another reset code</Link>}>
      <form className="space-y-4" onSubmit={handleSubmit((values) => reset.mutate({ ...challenge.data, ...values }))}>
        <PasswordFieldWithToggle required label="New password" autoComplete="new-password"
          {...register('password')} error={errors.password?.message} />
        <PasswordRequirementList value={password} />
        <PasswordFieldWithToggle required label="Confirm new password" autoComplete="new-password"
          {...register('password_confirmation')} error={errors.password_confirmation?.message} />
        <AuthError error={reset.error} />
        <Button className="w-full bg-legalBlue" isLoading={reset.isPending}>Update password</Button>
      </form>
    </ClientAuthLayout>
  );
}
