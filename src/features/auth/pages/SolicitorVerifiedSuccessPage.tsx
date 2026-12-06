import { CheckCircle2 } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/useAuthStore';
import { ClientAuthLayout } from '../components/ClientAuthLayout';

export function SolicitorVerifiedSuccessPage() {
  const isLawyer = useAuthStore((s) => s.isAuthenticated && s.user?.role === 'lawyer');
  const email = useAuthStore((s) => s.user?.email);
  if (!isLawyer) return <Navigate to="/solicitor/login" replace />;
  return (
    <ClientAuthLayout title="Email verified">
      <div className="space-y-5 text-center">
        <CheckCircle2 aria-hidden="true" className="mx-auto size-14 text-emerald-600" />
        <p>Thanks — <strong>{email}</strong> is confirmed. Next, set up your public profile.</p>
        <Link to="/solicitor/onboarding" className="block rounded-lg bg-legalBlue py-3 font-medium text-white">Start profile setup</Link>
      </div>
    </ClientAuthLayout>
  );
}
