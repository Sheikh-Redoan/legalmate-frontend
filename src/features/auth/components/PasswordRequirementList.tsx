import React from 'react';
import { Check, Circle } from 'lucide-react';
import { clsx } from 'clsx';

export interface PasswordRequirementListProps {
  value: string;
}

export const PasswordRequirementList: React.FC<PasswordRequirementListProps> = ({ value }) => {
  const requirements = [
    { label: 'At least 10 characters', met: value.length >= 10 },
    { label: 'One uppercase and one lowercase letter', met: /[A-Z]/.test(value) && /[a-z]/.test(value) },
    { label: 'One number (0-9)', met: /\d/.test(value) },
  ];

  return (
    <div className="space-y-2 text-xs">
      <p className="font-medium text-slate-600">Recommended for a stronger password:</p>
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
