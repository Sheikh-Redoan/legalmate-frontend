import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { AuthSplitLayout } from '../../../components/layout/AuthSplitLayout';
import { solicitorLoginSchema, SolicitorLoginFormValues } from '../validation/solicitorAuthSchemas';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../../../components/ui/Input';
import { PasswordFieldWithToggle } from '../components/PasswordFieldWithToggle';
import { Checkbox } from '../../../components/ui/Checkbox';
import { Button } from '../../../components/ui/Button';

export const SolicitorLoginPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const { handleSolicitorLogin } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SolicitorLoginFormValues>({
    resolver: zodResolver(solicitorLoginSchema),
    defaultValues: {
      email: 'harriet.clarke@clarkelaw.co.uk',
      password: 'Password123!',
      rememberMe: true,
    },
  });

  const onSubmit = async (data: SolicitorLoginFormValues) => {
    try {
      setLoading(true);
      await handleSolicitorLogin({
        email: data.email,
        password: data.password,
        rememberMe: data.rememberMe,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitLayout
      title="Solicitor Portal Login"
      subtitle="Sign in to your practitioner dashboard to manage enquiries, update fee schedules, and review consultation bookings."
      heroBadge="Practitioner Access"
      heroHeading="Manage your legal instructions with total oversight."
      heroDescription="Direct client lead workflow, video consultation scheduling, and real-time SRA profile management."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Professional Work Email"
          type="email"
          placeholder="name@firmname.co.uk"
          leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
          error={errors.email?.message}
          {...register('email')}
        />

        <PasswordFieldWithToggle
          label="Password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password')}
        />

        <div className="flex items-center justify-between text-xs pt-1">
          <Checkbox
            label={<span className="text-xs text-slate-600">Remember this device</span>}
            {...register('rememberMe')}
          />
          <Link
            to="/solicitor/forgot-password"
            className="font-semibold text-brand-700 hover:text-brand-800 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full font-bold mt-2"
          isLoading={loading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Sign In to Portal
        </Button>

        <p className="pt-3 text-center text-xs text-slate-500">
          Not listed yet?{' '}
          <Link to="/solicitor/register" className="font-semibold text-brand-700 hover:underline">
            Claim your SRA profile
          </Link>
        </p>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Restricted to Authorized Legal Practitioners & Staff</span>
        </div>
      </form>
    </AuthSplitLayout>
  );
};

export default SolicitorLoginPage;
