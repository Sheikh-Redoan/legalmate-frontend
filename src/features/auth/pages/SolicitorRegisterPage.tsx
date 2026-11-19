import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Mail, Building, ShieldCheck, ArrowRight } from 'lucide-react';
import { AuthSplitLayout } from '../../../components/layout/AuthSplitLayout';
import {
  solicitorRegisterSchema,
  SolicitorRegisterFormValues,
} from '../validation/solicitorAuthSchemas';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../../../components/ui/Input';
import { PasswordFieldWithToggle } from '../components/PasswordFieldWithToggle';
import { PasswordRequirementList } from '../components/PasswordRequirementList';
import { Checkbox } from '../../../components/ui/Checkbox';
import { Button } from '../../../components/ui/Button';

export const SolicitorRegisterPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const { handleSolicitorRegister } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SolicitorRegisterFormValues>({
    resolver: zodResolver(solicitorRegisterSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      firmName: '',
      sraNumber: '',
      password: '',
      confirmPassword: '',
      termsAccepted: false,
    },
  });

  const passwordValue = watch('password') || '';

  const onSubmit = async (data: SolicitorRegisterFormValues) => {
    try {
      setLoading(true);
      await handleSolicitorRegister({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        firmName: data.firmName,
        sraNumber: data.sraNumber,
        password: data.password,
        termsAccepted: data.termsAccepted,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitLayout
      title="Claim Your SRA Profile"
      subtitle="Register your practice to access the Solicitor Management Portal, verify fees, and connect with prospective clients."
      heroBadge="SRA Roll Verification"
      heroHeading="Join England & Wales's leading transparent solicitor marketplace."
      heroDescription="Direct qualified enquiries, verified Google Reviews integration, and full control over your published fixed-fee schedule."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="First Name"
            placeholder="e.g. Harriet"
            leftIcon={<User className="w-4 h-4 text-slate-400" />}
            error={errors.firstName?.message}
            {...register('firstName')}
          />
          <Input
            label="Last Name"
            placeholder="e.g. Clarke"
            leftIcon={<User className="w-4 h-4 text-slate-400" />}
            error={errors.lastName?.message}
            {...register('lastName')}
          />
        </div>

        {/* Firm Name */}
        <Input
          label="Registered Law Firm Name"
          placeholder="e.g. Clarke & Co Solicitors LLP"
          leftIcon={<Building className="w-4 h-4 text-slate-400" />}
          error={errors.firmName?.message}
          {...register('firmName')}
        />

        {/* SRA Roll Number */}
        <Input
          label="SRA Roll Number"
          placeholder="e.g. 549102"
          leftIcon={<ShieldCheck className="w-4 h-4 text-slate-400" />}
          helperText="Your 5-8 digit Solicitors Regulation Authority individual or entity number."
          error={errors.sraNumber?.message}
          {...register('sraNumber')}
        />

        {/* Work Email */}
        <Input
          label="Professional Work Email"
          type="email"
          placeholder="name@firmname.co.uk"
          leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
          helperText="We will send an email OTP to verify your professional domain."
          error={errors.email?.message}
          {...register('email')}
        />

        {/* Passwords */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <PasswordFieldWithToggle
            label="Create Password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password')}
          />
          <PasswordFieldWithToggle
            label="Confirm Password"
            placeholder="••••••••"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />
        </div>

        {/* Password Rules checklist */}
        <PasswordRequirementList value={passwordValue} />

        {/* Terms acceptance */}
        <div>
          <Checkbox
            label={
              <span className="text-xs text-slate-600">
                I certify that I am authorised to act on behalf of this SRA-regulated firm and agree to LegalMate's{' '}
                <Link to="/terms-conditions" className="text-brand-700 underline font-medium">
                  Solicitor Listing Terms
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

        {/* Submit button */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full font-bold mt-2"
          isLoading={loading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Verify SRA & Send Email Code
        </Button>

        <p className="pt-2 text-center text-xs text-slate-500">
          Already verified?{' '}
          <Link to="/solicitor/login" className="font-semibold text-brand-700 hover:underline">
            Sign in to Solicitor Portal
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
};

export default SolicitorRegisterPage;
