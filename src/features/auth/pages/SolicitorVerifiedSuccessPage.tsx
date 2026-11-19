import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { AuthSplitLayout } from '../../../components/layout/AuthSplitLayout';
import { Button } from '../../../components/ui/Button';

export const SolicitorVerifiedSuccessPage: React.FC = () => {
  return (
    <AuthSplitLayout
      title="Email Verified Successfully"
      subtitle="Your law firm domain and SRA credentials have been securely authenticated."
      heroBadge="Verification Complete"
      heroHeading="Now, let's complete your public profile setup."
      heroDescription="Set your transparent pricing schedule, define your core legal specialisms, and link Google Reviews in our 6-step wizard."
    >
      <div className="space-y-6 text-center py-4">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold font-serif text-slate-900">
            Welcome to the LegalMate Partner Network
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
            Your firm account is now active. To publish your profile and start receiving client instructions, complete our quick 6-step profile wizard.
          </p>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-left text-xs space-y-2">
          <div className="flex items-center gap-2 font-semibold text-slate-800">
            <Sparkles className="w-4 h-4 text-brand-700" />
            <span>What to expect in the Profile Wizard:</span>
          </div>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Upload practitioner photo and professional biography</li>
            <li>Select primary practice areas & niche matter tags</li>
            <li>Input fixed fee packages and standard hourly rates</li>
            <li>Connect Google Place ID for review synchronization</li>
          </ul>
        </div>

        <div className="pt-2">
          <Link to="/lawyer/onboarding">
            <Button variant="primary" size="lg" className="w-full font-bold" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Start Profile Setup Wizard (6 Steps)
            </Button>
          </Link>
        </div>
      </div>
    </AuthSplitLayout>
  );
};

export default SolicitorVerifiedSuccessPage;
