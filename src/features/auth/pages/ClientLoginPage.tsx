import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { AuthSplitLayout } from '../../../components/layout/AuthSplitLayout';
import { clientLoginSchema, ClientLoginFormValues } from '../validation/clientAuthSchemas';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';

export const ClientLoginPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const { handleClientLoginSendSms } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClientLoginFormValues>({
    resolver: zodResolver(clientLoginSchema),
    defaultValues: {
      phone: '07123456789',
    },
  });

  const onSubmit = async (data: ClientLoginFormValues) => {
    try {
      setLoading(true);
      await handleClientLoginSendSms({ phone: data.phone });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitLayout
      title="Client Portal Sign In"
      subtitle="Enter your UK mobile number to receive a secure 6-digit one-time login code. No passwords required."
      heroBadge="Passwordless Authentication"
      heroHeading="Track your legal enquiries and appointments in real-time."
      heroDescription="Manage active matters, review transparent fee quotes from SRA-regulated solicitors, and access video consultations securely."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          label="UK Mobile Number"
          placeholder="07123 456789"
          type="tel"
          leftIcon={<Phone className="w-4 h-4 text-slate-400" />}
          helperText="We will send an SMS with your one-time 6-digit access code."
          error={errors.phone?.message}
          {...register('phone')}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full font-bold"
          isLoading={loading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Send Verification Code
        </Button>

        <div className="pt-4 text-center space-y-3">
          <p className="text-xs text-slate-500">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-brand-700 hover:underline">
              Create an account
            </Link>
          </p>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Encrypted UK SMS Gateway with 256-bit SSL</span>
          </div>
        </div>
      </form>
    </AuthSplitLayout>
  );
};

export default ClientLoginPage;
