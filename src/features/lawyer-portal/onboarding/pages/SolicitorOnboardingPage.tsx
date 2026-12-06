import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { SEOHead } from '@/components/seo/SEOHead';
import { SolicitorEditor, type StepSummary } from '../editors/SolicitorEditor';
import { OnboardingStepper } from '../components/OnboardingStepper';

const steps = [
  ['profile', 'Basic information', 'Tell clients who you are.'],
  ['services', 'Practice areas', 'Choose the services you offer.'],
  ['fees', 'Fees', 'Share the fees you want clients to see.'],
  [
    'location',
    'Location',
    'Where are you based and who do you serve? Your address and contact details will be saved together.',
  ],
  ['location', 'Contact & professional', 'How should clients reach you?'],
] as const;

export function SolicitorOnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [review, setReview] = useState<StepSummary[]>([]);
  const [editing, setEditing] = useState(false);
  const current = steps[step];

  function saved(items: StepSummary[]) {
    setReview((old) => {
      const next = [...old];
      next.splice(step === 4 ? 3 : step, items.length, ...items);
      return next;
    });
    setStep(editing ? 5 : step + 1);
    setEditing(false);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b bg-white px-6 py-4">
        <div className="mx-auto max-w-6xl text-xl font-semibold">LegalMate</div>
      </header>
      <main className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:py-10">
        <OnboardingStepper currentStep={step + 1} />
        {current ? (
          <SolicitorEditor
            tab={current[0]}
            title={current[1]}
            description={current[2]}
            part={step === 3 ? 'address' : step === 4 ? 'contact' : undefined}
            onAddressNext={() => setStep(4)}
            onBack={
              step > 0 || editing
                ? () => {
                    setStep(editing && step !== 4 ? 5 : step - 1);
                  }
                : undefined
            }
            onSaved={saved}
          />
        ) : (
          <>
            <SEOHead title="Review setup | LegalMate" />
            <section className="space-y-6 rounded-xl border bg-white p-6 sm:p-8">
              <header>
                <h1 className="text-2xl font-semibold">Review your details</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Check your saved information before finishing setup.
                </p>
              </header>
              <dl className="divide-y rounded-lg border">
                {review.map((item, i) => (
                  <div key={item.title} className="flex items-center justify-between gap-4 p-4">
                    <div className="min-w-0">
                      <dt className="text-sm font-semibold">{item.title}</dt>
                      <dd className="whitespace-pre-line break-words text-sm text-slate-600">
                        {item.detail || 'Not provided'}
                      </dd>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setEditing(true);
                        setStep(i);
                      }}
                    >
                      Edit
                    </Button>
                  </div>
                ))}
              </dl>
              <p className="rounded-lg bg-blue-50 p-4 text-sm">
                Finishing setup does not submit your listing for approval or publish it.
              </p>
            </section>
            <div className="flex justify-between">
              <Button variant="ghost" onClick={() => setStep(4)}>
                Back
              </Button>
              <Button onClick={() => navigate('/solicitor/onboarding/success', { replace: true })}>
                Finish setup
              </Button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
