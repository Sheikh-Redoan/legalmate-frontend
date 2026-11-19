import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Clock, Bell } from 'lucide-react';
import { SEOHead } from '@/components/seo/SEOHead';
import { Button } from '@/components/ui/Button';

export const OnboardingSuccessPage: React.FC = () => {
  return (
    <>
      <SEOHead title="Profile Submitted | LegalMate" />
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
            </div>

            <h1 className="text-2xl font-semibold text-gray-900 mb-3">
              Profile Submitted!
            </h1>
            <p className="text-gray-600 mb-6">
              Thank you for completing your profile. Our compliance team will review your listing and SRA verification.
            </p>

            <div className="bg-amber-50 rounded-xl p-4 flex items-start gap-3 text-left mb-8">
              <Clock className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-amber-800">Awaiting Review</p>
                <p className="text-xs text-amber-700 mt-0.5">
                  Your profile will be live within 1–2 business days. We'll email you once approved.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg text-sm text-gray-600">
                <Bell className="w-4 h-4 text-gray-400" />
                You'll receive an email at the address you registered with
              </div>
            </div>

            <div className="mt-8">
              <Link to="/solicitor/portal/overview">
                <Button className="w-full">Go to Dashboard</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
