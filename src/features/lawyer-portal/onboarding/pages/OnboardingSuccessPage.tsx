import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { SEOHead } from '@/components/seo/SEOHead';

export function OnboardingSuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <SEOHead title="Setup complete | LegalMate" />
      <section className="w-full max-w-md space-y-4 rounded-2xl border bg-white p-8 text-center shadow-sm">
        <CheckCircle className="mx-auto h-12 w-12 text-emerald-600" />
        <h1 className="text-2xl font-semibold">Setup complete</h1>
        <p className="text-sm text-slate-600">
          Your profile details are saved. You can update them in the solicitor portal at any time.
        </p>
        <Link
          to="/solicitor/portal/overview"
          className="inline-block rounded-lg bg-brand-700 px-5 py-3 text-sm font-medium text-white"
        >
          Go to dashboard
        </Link>
      </section>
    </main>
  );
}
