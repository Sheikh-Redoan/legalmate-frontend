import React from 'react';
import { clsx } from 'clsx';
import { Mail, Phone, Video } from 'lucide-react';
import { formatContactMethod, getStatusBadgeStyle } from '../utils/enquiryUi';

interface EnquiryStatusBadgeProps {
  label: string;
  statusKey?: string;
  className?: string;
}

export const EnquiryStatusBadge: React.FC<EnquiryStatusBadgeProps> = ({
  label,
  statusKey,
  className,
}) => {
  const style = getStatusBadgeStyle(statusKey || label);

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize',
        style,
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      {label || statusKey || 'Unknown'}
    </span>
  );
};

interface ContactMethodBadgeProps {
  method?: string | null;
  highlight?: boolean;
  className?: string;
}

export const ContactMethodBadge: React.FC<ContactMethodBadgeProps> = ({
  method,
  highlight = false,
  className,
}) => {
  const normalized = (method ?? '').trim().toLowerCase();
  const Icon = normalized === 'phone' ? Phone : normalized === 'video' ? Video : Mail;

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 text-xs font-medium',
        highlight
          ? 'rounded-md bg-brand-50 px-2 py-0.5 text-brand-700 border border-brand-200'
          : 'text-slate-600',
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span>Prefers {formatContactMethod(method).toLowerCase()}</span>
    </span>
  );
};

