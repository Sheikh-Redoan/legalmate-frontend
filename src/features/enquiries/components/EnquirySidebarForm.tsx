import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Solicitor } from '../../../types/solicitor.types';
import { enquirySchema, EnquiryFormValues } from '../validation/enquirySchema';
import { useSubmitEnquiry } from '../hooks/useSubmitEnquiry';
import { EnquirySuccessModal } from './EnquirySuccessModal';
import { useToast } from '../../../context/ToastContext';

export interface EnquirySidebarFormProps {
  solicitor: Solicitor;
}

export const EnquirySidebarForm: React.FC<EnquirySidebarFormProps> = ({ solicitor }) => {
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const { error: toastError } = useToast();
  const submitMutation = useSubmitEnquiry();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      practiceArea: solicitor.practiceAreas[0] || 'Family Law',
      preferredContactMethod: 'email',
      summary: '',
      urgency: 'routine',
      postcode: '',
      consentGiven: false,
    },
  });

  const preferredMethod = watch('preferredContactMethod');
  const consentGiven = watch('consentGiven');
  const firstName = solicitor.name.split(' ')[0] || 'The solicitor';
  const practiceArea = solicitor.practiceAreas[0] || 'Family Law';

  const onSubmit = async (data: EnquiryFormValues) => {
    try {
      await submitMutation.mutateAsync({
        solicitorId: solicitor.id,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        practiceArea: data.practiceArea,
        preferredContactMethod: data.preferredContactMethod,
        summary: data.summary,
        urgency: data.urgency,
        postcode: data.postcode,
        consentGiven: data.consentGiven,
      });

      setSubmittedEmail(data.email);
      setSuccessModalOpen(true);
      reset();
    } catch {
      toastError(
        'Submission Failed',
        'Could not send your enquiry at this time. Please try again or call the firm directly.'
      );
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full p-6 bg-white rounded-xl shadow-[0px_4px_16px_-6px_rgba(16,42,67,0.08),0px_1px_2px_0px_rgba(16,42,67,0.04)] border border-slate-200 flex flex-col justify-start items-start">
        {/* Header */}
        <h3 className="text-sky-950 text-lg font-bold font-['Lora',serif] leading-7">
          Send an enquiry
        </h3>
        <p className="text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5 pt-1">
          Free and with no obligation. {firstName} will reply to you directly.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="w-full pt-5 flex flex-col gap-4">
          {/* Full Name */}
          <div className="flex flex-col">
            <label
              htmlFor="enquiry-fullName"
              className="text-gray-800 text-sm font-medium font-['Source_Sans_3',sans-serif] leading-5 pb-1.5 flex items-center gap-1"
            >
              <span>Full name</span>
              <span className="text-rose-700">*</span>
            </label>
            <input
              id="enquiry-fullName"
              type="text"
              {...register('fullName')}
              placeholder="e.g. Jane Doe"
              className={`w-full h-11 px-3.5 bg-white rounded-lg border text-base font-normal font-['Source_Sans_3',sans-serif] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-800 ${
                errors.fullName ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'
              }`}
            />
            {errors.fullName && (
              <span className="text-xs text-rose-600 mt-1">{errors.fullName.message}</span>
            )}
          </div>

          {/* Email Address */}
          <div className="flex flex-col">
            <label
              htmlFor="enquiry-email"
              className="text-gray-800 text-sm font-medium font-['Source_Sans_3',sans-serif] leading-5 pb-1.5 flex items-center gap-1"
            >
              <span>Email address</span>
              <span className="text-rose-700">*</span>
            </label>
            <input
              id="enquiry-email"
              type="email"
              {...register('email')}
              placeholder="name@example.co.uk"
              className={`w-full h-11 px-3.5 bg-white rounded-lg border text-base font-normal font-['Source_Sans_3',sans-serif] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-800 ${
                errors.email ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'
              }`}
            />
            {errors.email && (
              <span className="text-xs text-rose-600 mt-1">{errors.email.message}</span>
            )}
          </div>

          {/* Phone Number */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between pb-1.5">
              <label
                htmlFor="enquiry-phone"
                className="text-gray-800 text-sm font-medium font-['Source_Sans_3',sans-serif] leading-5"
              >
                Phone number
              </label>
              <span className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif]">
                Optional
              </span>
            </div>
            <input
              id="enquiry-phone"
              type="tel"
              {...register('phone')}
              placeholder="07700 900123"
              className="w-full h-11 px-3.5 bg-white rounded-lg border border-slate-200 text-base font-normal font-['Source_Sans_3',sans-serif] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-800"
            />
          </div>

          {/* Briefly describe your legal matter */}
          <div className="flex flex-col">
            <label
              htmlFor="enquiry-summary"
              className="text-gray-800 text-sm font-medium font-['Source_Sans_3',sans-serif] leading-5 pb-1.5 flex items-center gap-1"
            >
              <span>Briefly describe your legal matter</span>
              <span className="text-rose-700">*</span>
            </label>
            <textarea
              id="enquiry-summary"
              rows={4}
              {...register('summary')}
              placeholder="Please provide details about your situation..."
              className={`w-full p-2.5 bg-white rounded-lg border text-base font-normal font-['Source_Sans_3',sans-serif] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-800 resize-none ${
                errors.summary ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'
              }`}
            />
            <span className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif] leading-4 pt-1.5">
              A few sentences is enough. Please don't include documents or sensitive details at this stage.
            </span>
            {errors.summary && (
              <span className="text-xs text-rose-600 mt-1">{errors.summary.message}</span>
            )}
          </div>

          {/* Preferred contact method */}
          <div className="flex flex-col pt-1">
            <span className="text-gray-800 text-sm font-medium font-['Source_Sans_3',sans-serif] leading-5">
              Preferred contact method
            </span>
            <div className="pt-2 flex items-center gap-5">
              {/* Email Option */}
              <label
                className="flex items-center gap-2 cursor-pointer select-none"
                onClick={() => setValue('preferredContactMethod', 'email')}
              >
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                    preferredMethod === 'email'
                      ? 'border-sky-950 bg-white'
                      : 'border-slate-400 bg-white'
                  }`}
                >
                  {preferredMethod === 'email' && (
                    <div className="w-2 h-2 rounded-full bg-sky-950" />
                  )}
                </div>
                <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                  Email
                </span>
              </label>

              {/* Phone Option */}
              <label
                className="flex items-center gap-2 cursor-pointer select-none"
                onClick={() => setValue('preferredContactMethod', 'phone')}
              >
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                    preferredMethod === 'phone'
                      ? 'border-sky-950 bg-white'
                      : 'border-slate-400 bg-white'
                  }`}
                >
                  {preferredMethod === 'phone' && (
                    <div className="w-2 h-2 rounded-full bg-sky-950" />
                  )}
                </div>
                <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                  Phone
                </span>
              </label>
            </div>
          </div>

          {/* Consent Checkbox */}
          <div className="py-2 flex flex-col">
            <label className="flex items-start gap-3 cursor-pointer select-none">
              <div
                onClick={() => setValue('consentGiven', !consentGiven, { shouldValidate: true })}
                className={`w-4 h-4 rounded-xs border mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                  consentGiven
                    ? 'border-sky-950 bg-sky-950 text-white'
                    : 'border-slate-400 bg-white'
                }`}
              >
                {consentGiven && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                I agree to Legal Mate sharing my enquiry with this solicitor. See our{' '}
                <Link
                  to="/privacy-policy"
                  className="text-sky-950 text-sm font-medium underline hover:text-[#020DA8]"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.consentGiven && (
              <span className="text-xs text-rose-600 mt-1 pl-7">
                {errors.consentGiven.message}
              </span>
            )}
          </div>

          {/* Submit Enquiry Button */}
          <button
            type="submit"
            disabled={isSubmitting || submitMutation.isPending}
            className="w-full h-12 px-6 bg-[#020DA8] hover:bg-[#001cd9] active:scale-[0.99] text-white text-base font-semibold font-['Source_Sans_3',sans-serif] rounded-lg shadow-sm flex items-center justify-center transition-all cursor-pointer disabled:opacity-60"
          >
            {isSubmitting || submitMutation.isPending ? 'Sending...' : 'Submit Enquiry'}
          </button>
        </form>
      </div>

      {/* Alternative discovery link */}
      <div className="pt-4 text-center">
        <span className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif] leading-4">
          Looking for something else?{' '}
        </span>
        <Link
          to={`/solicitors?practice=${encodeURIComponent(practiceArea)}`}
          className="text-sky-950 text-xs font-medium font-['Source_Sans_3',sans-serif] underline hover:text-[#020DA8] leading-4"
        >
          More {practiceArea} solicitors
        </Link>
      </div>

      <EnquirySuccessModal
        isOpen={successModalOpen}
        onClose={() => setSuccessModalOpen(false)}
        solicitor={solicitor}
        clientEmail={submittedEmail}
      />
    </div>
  );
};
