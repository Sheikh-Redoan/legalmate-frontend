import React from 'react';
import { Check } from 'lucide-react';

const STEPS = [
  { number: 1, label: 'Personal' },
  { number: 2, label: 'Practice' },
  { number: 3, label: 'Fees' },
  { number: 4, label: 'Location' },
  { number: 5, label: 'Photo' },
  { number: 6, label: 'Review' },
];

interface OnboardingStepperProps {
  currentStep: number;
}

export const OnboardingStepper: React.FC<OnboardingStepperProps> = ({ currentStep }) => {
  return (
    <div className="w-full">
      <div className="flex items-center">
        {STEPS.map((step, idx) => {
          const done = step.number < currentStep;
          const active = step.number === currentStep;
          return (
            <React.Fragment key={step.number}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                    done
                      ? 'bg-blue-700 text-white'
                      : active
                      ? 'bg-blue-700 text-white ring-4 ring-blue-100'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {done ? <Check className="w-4 h-4" /> : step.number}
                </div>
                <span className={`mt-1.5 text-xs font-medium ${active ? 'text-blue-700' : done ? 'text-gray-700' : 'text-gray-400'}`}>
                  {step.label}
                </span>
              </div>
              {idx < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 mb-5 transition-colors ${done ? 'bg-blue-700' : 'bg-gray-200'}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
