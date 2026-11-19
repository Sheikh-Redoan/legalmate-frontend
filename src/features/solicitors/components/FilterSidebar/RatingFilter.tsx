import React from 'react';
import { Star } from 'lucide-react';
import { clsx } from 'clsx';

interface RatingFilterProps {
  minRating?: number;
  onChange: (val?: number) => void;
}

export const RatingFilter: React.FC<RatingFilterProps> = ({ minRating, onChange }) => {
  const options = [
    { label: 'Any rating', value: undefined },
    { label: '4.5 & above', value: 4.5 },
    { label: '4.8 & above', value: 4.8 },
  ];

  return (
    <div className="space-y-2">
      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
        Client Rating
      </label>
      <div className="space-y-1.5">
        {options.map((opt, i) => {
          const isSelected = minRating === opt.value;
          return (
            <button
              key={i}
              type="button"
              onClick={() => onChange(opt.value)}
              className={clsx(
                'flex items-center justify-between w-full text-xs px-2.5 py-1.5 rounded-lg border text-left transition-colors',
                isSelected
                  ? 'border-brand-600 bg-brand-50 text-brand-900 font-semibold'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              )}
            >
              <span>{opt.label}</span>
              {opt.value && (
                <div className="flex items-center text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-current" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
