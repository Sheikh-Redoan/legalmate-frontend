import React from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface ListingStatusCardProps {
  status: 'live' | 'pending_review' | 'suspended' | 'draft';
}

const STATUS_CONFIG = {
  live: {
    icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
    label: 'Live',
    description: 'Your listing is live and visible to clients.',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    dot: 'bg-emerald-500',
  },
  pending_review: {
    icon: <AlertCircle className="w-6 h-6 text-amber-500" />,
    label: 'Pending Review',
    description: 'Your listing is under review. Usually takes 1–2 business days.',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    dot: 'bg-amber-500',
  },
  suspended: {
    icon: <XCircle className="w-6 h-6 text-red-500" />,
    label: 'Suspended',
    description: 'Your listing has been suspended. Contact support for more info.',
    bg: 'bg-red-50',
    border: 'border-red-200',
    dot: 'bg-red-500',
  },
  draft: {
    icon: <AlertCircle className="w-6 h-6 text-gray-400" />,
    label: 'Draft',
    description: 'Complete your profile setup to publish your listing.',
    bg: 'bg-gray-50',
    border: 'border-gray-200',
    dot: 'bg-gray-400',
  },
};

export const ListingStatusCard: React.FC<ListingStatusCardProps> = ({ status }) => {
  const cfg = STATUS_CONFIG[status];
  return (
    <div className={`rounded-xl border p-5 flex items-center gap-4 ${cfg.bg} ${cfg.border}`}>
      {cfg.icon}
      <div>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${cfg.dot} animate-pulse`} />
          <p className="text-sm font-semibold text-gray-900">{cfg.label}</p>
        </div>
        <p className="text-xs text-gray-600 mt-0.5">{cfg.description}</p>
      </div>
    </div>
  );
};
