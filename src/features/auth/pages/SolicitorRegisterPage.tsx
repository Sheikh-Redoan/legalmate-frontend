import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Checkbox } from '@/components/ui/Checkbox';
import { ClientAuthLayout } from '../components/ClientAuthLayout';
import { AuthError } from '../components/AuthError';
import { solicitorRegisterSchema } from '../validation/solicitorAuthSchemas';
import { authApi } from '../services/authApi';

export function SolicitorRegisterPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(solicitorRegisterSchema) });
  const registration = useMutation({
    mutationFn: authApi.registerSolicitor,
    gcTime: 0,
    onSuccess: ({ email, expires_in_minutes }) => navigate(`/solicitor/verify-otp?email=${encodeURIComponent(email)}`, { state: { minutes: expires_in_minutes } }),
  });
  return (
    <ClientAuthLayout title="Create your solicitor account" subtitle="Takes about a minute. You’ll complete your public profile next."
      footer={<>Already registered? <Link to="/solicitor/login">Sign in</Link></>}>
      <form className="space-y-3" onSubmit={handleSubmit(({ name, phone, email, firm_name, sra_number, password, password_confirmation }) =>
        registration.mutate({ name, phone, email, firm_name, sra_number, password, password_confirmation }))}>
        <Input required label="Solicitor or firm name" autoComplete="organization" {...register('firm_name')} error={errors.firm_name?.message} />
        <Input required label="Contact person’s name" autoComplete="name" {...register('name')} error={errors.name?.message} />
        <Input required label="Work email" type="email" autoComplete="email" {...register('email')} error={errors.email?.message} />
        <Input required label="Mobile number" type="tel" autoComplete="tel" {...register('phone')} error={errors.phone?.message} />
        <Input required label="SRA number" {...register('sra_number')} error={errors.sra_number?.message} />
        <div className="grid gap-3 sm:grid-cols-2">
          <Input required label="Password" type="password" autoComplete="new-password" {...register('password')} error={errors.password?.message} />
          <Input required label="Confirm password" type="password" autoComplete="new-password" {...register('password_confirmation')} error={errors.password_confirmation?.message} />
        </div>
        <Checkbox required id="solicitor-terms" {...register('termsAccepted')} error={errors.termsAccepted?.message}
          label={<>I agree to the <Link className="underline" to="/terms-conditions" target="_blank">Terms</Link> and <Link className="underline" to="/privacy-policy" target="_blank">Privacy Policy</Link>.</>} />
        <AuthError error={registration.error} />
        <Button className="w-full bg-legalBlue" isLoading={registration.isPending}>Submit Registration</Button>
      </form>
    </ClientAuthLayout>
  );
}
