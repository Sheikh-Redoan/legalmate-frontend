import React from 'react';
import { clsx } from 'clsx';
import { EnquiryStatus } from '../../types/enquiry.types';

export interface StatusBadgeProps {
  status: EnquiryStatus | 'confirmed' | 'active' | 'under_review' | 'paused' | 'incomplete' | 'cancelled' | 'rescheduled' | 'pending' | 'completed' | string;
  className?: string;
  compact?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className, compact }) => {
  const configs: Record<string, { label: string; style: string }> = {
    requested: { label: 'Requested', style: 'bg-blue-50 text-blue-700 border-blue-200' },
    accepted: { label: 'Accepted', style: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    confirmed: { label: 'Confirmed', style: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    active: { label: 'Active', style: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    responded: { label: 'Responded', style: compact ? 'bg-emerald-50 text-emerald-700' : 'bg-purple-50 text-purple-700 border-purple-200' },
    pending: { label: compact ? 'Pending' : 'Pending Review', style: 'bg-amber-50 text-amber-700 border-amber-200' },
    under_review: { label: 'Under Review', style: 'bg-amber-50 text-amber-700 border-amber-200' },
    declined: { label: 'Declined', style: 'bg-rose-50 text-rose-700 border-rose-200' },
    completed: { label: 'Completed', style: 'bg-slate-100 text-slate-700 border-slate-200' },
    paused: { label: 'Paused', style: 'bg-slate-100 text-slate-700 border-slate-200' },
    incomplete: { label: 'Incomplete', style: 'bg-orange-50 text-orange-700 border-orange-200' },
  };

  const current = configs[status] || {
    label: status,
    style: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
        !compact && 'border',
        current.style,
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-75" />
      {current.label}
    </span>
  );
};
