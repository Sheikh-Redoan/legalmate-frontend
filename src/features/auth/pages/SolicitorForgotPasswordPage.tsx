import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { clientLoginSchema } from '../validation/clientAuthSchemas';
import { ClientAuthLayout } from '../components/ClientAuthLayout';
import { AuthError } from '../components/AuthError';
import { authApi } from '../services/authApi';

const emailSchema = clientLoginSchema.pick({ email: true });

export function SolicitorForgotPasswordPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(emailSchema) });
  const request = useMutation({
    mutationFn: authApi.forgotPassword,
    onSuccess: (_, email) => navigate(`/solicitor/reset-sent?email=${encodeURIComponent(email)}`),
  });
  return (
    <ClientAuthLayout title="Reset your Password" subtitle="Enter your account email and we’ll send you a reset code.">
      <form className="space-y-4" onSubmit={handleSubmit(({ email }) => request.mutate(email))}>
        <Input label="Email" type="email" autoComplete="email" {...register('email')} error={errors.email?.message} />
        <AuthError error={request.error} />
        <Button className="w-full bg-legalBlue" isLoading={request.isPending}>Send reset code</Button>
        <Link className="block text-center text-sm underline" to="/solicitor/login">Back to sign in</Link>
      </form>
    </ClientAuthLayout>
  );
}
