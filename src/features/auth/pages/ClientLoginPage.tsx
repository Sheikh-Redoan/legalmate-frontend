import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { clientLoginSchema } from '../validation/clientAuthSchemas';
import { authApi } from '../services/authApi';
import { ClientAuthLayout } from '../components/ClientAuthLayout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { apiErrorMessage } from '@/api/axiosClient';
import { useAuthStore } from '@/stores/useAuthStore';

export function ClientLoginPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(clientLoginSchema) });
  const login = useMutation({
    mutationFn: authApi.loginClient,
    onSuccess: ({ user, token }) => {
      useAuthStore.getState().login(user, token);
      navigate('/my-account', { replace: true });
    },
  });
  return (
    <ClientAuthLayout
      title="Welcome Back"
      subtitle="Enter your email address and password to sign in."
      footer={
        <>
          <p>
            New here? <Link to="/register">Create an account</Link>
          </p>
          <p className="mt-8">
            <ShieldCheck className="inline size-4 text-emerald-600" /> Are you a solicitor? Use the
            separate <Link to="/solicitor/login">Solicitor sign in</Link>.
          </p>
        </>
      }
    >
      <form onSubmit={handleSubmit((data) => login.mutate(data))} className="space-y-4">
        <Input
          required
          label="Email address"
          type="email"
          autoComplete="username"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          required
          label="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />
        {login.isError && (
          <p role="alert" className="text-sm text-red-700">
            {apiErrorMessage(login.error)}
          </p>
        )}
        <Button className="w-full bg-legalBlue" isLoading={login.isPending}>
          Sign in
        </Button>
      </form>
    </ClientAuthLayout>
  );
}
