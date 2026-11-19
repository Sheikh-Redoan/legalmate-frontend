import React from 'react';
import { Check, Circle } from 'lucide-react';
import { clsx } from 'clsx';

export interface PasswordRequirementListProps {
  value: string;
}

export const PasswordRequirementList: React.FC<PasswordRequirementListProps> = ({ value }) => {
  const requirements = [
    { label: 'At least 8 characters', met: value.length >= 8 },
    { label: 'One uppercase letter (A-Z)', met: /[A-Z]/.test(value) },
    { label: 'One lowercase letter (a-z)', met: /[a-z]/.test(value) },
    { label: 'One number (0-9)', met: /\d/.test(value) },
    { label: 'One special symbol (!@#$%^&*)', met: /[^A-Za-z0-9]/.test(value) },
  ];

  return (
    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 space-y-2 text-xs">
      <p className="font-semibold text-slate-700">Password requirements:</p>
      <div className="space-y-1.5">
        {requirements.map((req, idx) => (
          <div
            key={idx}
            className={clsx(
              'flex items-center gap-2 transition-colors',
              req.met ? 'text-emerald-700 font-medium' : 'text-slate-400'
            )}
          >
            {req.met ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            ) : (
              <Circle className="w-3 h-3 text-slate-300 shrink-0" />
            )}
            <span>{req.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
