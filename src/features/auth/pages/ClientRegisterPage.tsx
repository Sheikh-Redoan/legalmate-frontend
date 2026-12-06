import { Link, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ClientAuthLayout } from '../components/ClientAuthLayout';
import { clientRegisterSchema, type ClientRegisterFormValues } from '../validation/clientAuthSchemas';
import { authApi } from '../services/authApi';
import { Input } from '@/components/ui/Input';
import { Checkbox } from '@/components/ui/Checkbox';
import { Button } from '@/components/ui/Button';
import { apiErrorMessage } from '@/api/axiosClient';

export function ClientRegisterPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClientRegisterFormValues>({ resolver: zodResolver(clientRegisterSchema) });
  const registration = useMutation({
    mutationFn: authApi.registerClient,
    onSuccess: (data) =>
      navigate(`/verify?email=${encodeURIComponent(data.email)}`, {
        state: { minutes: data.expires_in_minutes },
      }),
  });
  return (
    <ClientAuthLayout
      title="Create your account"
      subtitle="Enter your details. We’ll email you a code to verify your account."
      footer={
        <>
          Already registered? <Link to="/login">Sign in</Link>
        </>
      }
    >
      <form
        className="space-y-3"
        onSubmit={handleSubmit(({ name, email, phone, password, password_confirmation }) =>
          registration.mutate({ name, email, phone, password, password_confirmation })
        )}
      >
        <Input
          required
          label="Full name"
          autoComplete="name"
          {...register('name')}
          error={errors.name?.message}
        />
        <Input
          required
          label="UK mobile number"
          type="tel"
          autoComplete="tel"
          {...register('phone')}
          error={errors.phone?.message}
        />
        <Input
          required
          label="Email address"
          type="email"
          autoComplete="email"
          {...register('email')}
          error={errors.email?.message}
        />
        <Input
          required
          label="Password"
          type="password"
          autoComplete="new-password"
          {...register('password')}
          error={errors.password?.message}
        />
        <Input
          required
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          {...register('password_confirmation')}
          error={errors.password_confirmation?.message}
        />
        <Checkbox
          required
          id="client-terms"
          label={
            <>
              I agree to the{' '}
              <Link className="underline" to="/terms-conditions" target="_blank">
                Terms
              </Link>{' '}
              and{' '}
              <Link className="underline" to="/privacy-policy" target="_blank">
                Privacy Policy
              </Link>
            </>
          }
          {...register('termsAccepted')}
          error={errors.termsAccepted?.message}
        />
        {registration.isError && (
          <p role="alert" className="text-sm text-red-700">
            {apiErrorMessage(registration.error)}
          </p>
        )}
        <Button className="w-full bg-legalBlue" isLoading={registration.isPending}>
          Submit Registration
        </Button>
      </form>
    </ClientAuthLayout>
  );
}
