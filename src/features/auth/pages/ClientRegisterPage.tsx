import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Phone, Mail, ArrowRight } from 'lucide-react';
import { AuthSplitLayout } from '../../../components/layout/AuthSplitLayout';
import { clientRegisterSchema, ClientRegisterFormValues } from '../validation/clientAuthSchemas';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import { Button } from '../../../components/ui/Button';

export const ClientRegisterPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const { handleClientLoginSendSms } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClientRegisterFormValues>({
    resolver: zodResolver(clientRegisterSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      termsAccepted: false,
    },
  });

  const onSubmit = async (data: ClientRegisterFormValues) => {
    try {
      setLoading(true);
      await handleClientLoginSendSms({ phone: data.phone });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitLayout
      title="Create Client Account"
      subtitle="Register to save solicitors to your shortlist, track enquiry statuses, and book video appointments."
      heroBadge="Client Protection"
      heroHeading="Compare, consult, and instruct solicitors with confidence."
      heroDescription="Enjoy transparent fees, clear communication milestones, and verified SRA legal advice."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Full Name"
          placeholder="e.g. Alex Morgan"
          leftIcon={<User className="w-4 h-4 text-slate-400" />}
          error={errors.fullName?.message}
          {...register('fullName')}
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="name@example.co.uk"
          leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="UK Mobile Phone"
          type="tel"
          placeholder="07123 456789"
          leftIcon={<Phone className="w-4 h-4 text-slate-400" />}
          helperText="We will verify this number with a one-time SMS code."
          error={errors.phone?.message}
          {...register('phone')}
        />

        <div>
          <Checkbox
            label={
              <span className="text-xs text-slate-600">
                I agree to the{' '}
                <Link to="/terms-conditions" className="text-brand-700 underline font-medium">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="/privacy-policy" className="text-brand-700 underline font-medium">
                  Privacy Policy
                </Link>
                .
              </span>
            }
            error={errors.termsAccepted?.message}
            {...register('termsAccepted')}
          />
          {errors.termsAccepted && (
            <p className="text-xs text-red-600 mt-1">{errors.termsAccepted.message}</p>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full font-bold mt-2"
          isLoading={loading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Create Account & Verify Phone
        </Button>

        <p className="pt-3 text-center text-xs text-slate-500">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-brand-700 hover:underline">
            Sign in here
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
};

export default ClientRegisterPage;
