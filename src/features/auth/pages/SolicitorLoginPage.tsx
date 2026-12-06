import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useAuthStore } from '@/stores/useAuthStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Checkbox } from '@/components/ui/Checkbox';
import { useState } from 'react';
import { ClientAuthLayout } from '../components/ClientAuthLayout';
import { AuthError } from '../components/AuthError';
import { clientLoginSchema } from '../validation/clientAuthSchemas';
import { authApi } from '../services/authApi';

export function SolicitorLoginPage() {
  const navigate = useNavigate();
  const isLawyer = useAuthStore((s) => s.isAuthenticated && s.user?.role === 'lawyer');
  const [savedEmail] = useState(() => localStorage.getItem('solicitor-remembered-email') ?? '');
  const [remember, setRemember] = useState(Boolean(savedEmail));
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(clientLoginSchema), defaultValues: { email: savedEmail, password: '' } });
  const login = useMutation({
    mutationFn: authApi.loginSolicitor,
    gcTime: 0,
    onSuccess: ({ user, token }) => {
      useAuthStore.getState().login(user, token);
      if (remember && user.email) localStorage.setItem('solicitor-remembered-email', user.email);
      navigate('/solicitor/portal', { replace: true });
    },
  });
  return (
    <ClientAuthLayout title="Solicitor Sign In" subtitle="Manage your LegalMate listing."
      footer={<><p>New here? <Link to="/solicitor/register">Create an account</Link></p>
        {isLawyer && <p className="mt-4"><Link to="/solicitor/onboarding">Continue profile setup</Link></p>}</>}>
      <form className="space-y-4" onSubmit={handleSubmit((data) => login.mutate(data))}>
        <Input label="Email" type="email" autoComplete="username" {...register('email')} error={errors.email?.message} />
        <Input label="Password" type="password" autoComplete="current-password" {...register('password')} error={errors.password?.message} />
        <div className="flex items-center justify-between gap-2">
          <Checkbox label="Remember my email" checked={remember} onChange={(e) => {
            setRemember(e.target.checked);
            if (!e.target.checked) localStorage.removeItem('solicitor-remembered-email');
          }} />
          <Link className="text-sm font-medium text-legalBlue" to="/solicitor/forgot-password">Forgot password?</Link>
        </div>
        <AuthError error={login.error} />
        <Button className="w-full bg-legalBlue" isLoading={login.isPending}>Sign in</Button>
      </form>
    </ClientAuthLayout>
  );
}
