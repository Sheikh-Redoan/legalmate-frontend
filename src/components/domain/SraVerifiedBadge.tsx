import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { clsx } from 'clsx';

export interface SraVerifiedBadgeProps {
  sraNumber?: string;
  showTooltip?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export const SraVerifiedBadge: React.FC<SraVerifiedBadgeProps> = ({
  sraNumber,
  size = 'md',
  className,
}) => {
  return (
    <div
      className={clsx(
        'group relative inline-flex items-center gap-1.5 rounded-full bg-badge-sraBg text-badge-sraText border border-badge-sraBorder font-medium cursor-help transition-all shadow-2xs',
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
        className
      )}
      title="Verified on the Solicitors Regulation Authority (SRA) official roll"
    >
      <ShieldCheck className={clsx(size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4', 'text-emerald-700 shrink-0')} />
      <span>SRA Verified</span>
      {sraNumber && <span className="opacity-75 font-mono text-[10px]">#{sraNumber}</span>}

      {/* Tooltip on hover */}
      <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 rounded-lg bg-slate-900 p-2 text-center text-[11px] text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 z-50">
        Regulated by the Solicitors Regulation Authority (SRA) in England & Wales.
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
      </div>
    </div>
  );
};
