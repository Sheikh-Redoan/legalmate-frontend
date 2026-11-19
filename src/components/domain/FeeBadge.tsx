import React from 'react';
import { Tag, Clock, Gift, ShieldAlert } from 'lucide-react';
import { clsx } from 'clsx';
import { FeeType } from '../../types/fee.types';

export interface FeeBadgeProps {
  type: FeeType | 'legal_aid' | 'free_initial';
  label?: string;
  className?: string;
}

export const FeeBadge: React.FC<FeeBadgeProps> = ({ type, label, className }) => {
  const configs = {
    fixed: {
      text: label || 'Fixed Fee',
      icon: <Tag className="w-3 h-3 text-blue-700" />,
      style: 'bg-blue-50 text-blue-800 border-blue-200',
    },
    hourly: {
      text: label || 'Hourly Rate',
      icon: <Clock className="w-3 h-3 text-slate-700" />,
      style: 'bg-slate-100 text-slate-800 border-slate-200',
    },
    free_consultation: {
      text: label || 'Free Consultation',
      icon: <Gift className="w-3 h-3 text-emerald-700" />,
      style: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
    free_initial: {
      text: label || 'Free Initial Call',
      icon: <Gift className="w-3 h-3 text-emerald-700" />,
      style: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
    conditional_fee: {
      text: label || 'No Win No Fee',
      icon: <ShieldAlert className="w-3 h-3 text-purple-700" />,
      style: 'bg-purple-50 text-purple-800 border-purple-200',
    },
    legal_aid: {
      text: label || 'Legal Aid Available',
      icon: <Tag className="w-3 h-3 text-amber-700" />,
      style: 'bg-amber-50 text-amber-800 border-amber-200',
    },
  };

  const current = configs[type] || configs.fixed;

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border shrink-0',
        current.style,
        className
      )}
    >
      {current.icon}
      <span>{current.text}</span>
    </span>
  );
};
