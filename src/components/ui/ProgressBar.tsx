import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface ProgressBarProps {
  value: number; // 0 to 100
  max?: number;
  label?: string;
  showPercentage?: boolean;
  color?: 'brand' | 'success' | 'amber';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  showPercentage = false,
  color = 'brand',
  size = 'md',
  className,
}) => {
  const percent = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  const heights = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  const colors = {
    brand: 'bg-brand-600',
    success: 'bg-emerald-600',
    amber: 'bg-amber-500',
  };

  return (
    <div className={twMerge(clsx('w-full', className))}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-1.5 text-xs font-medium text-slate-700">
          {label && <span>{label}</span>}
          {showPercentage && <span>{percent}%</span>}
        </div>
      )}
      <div className={clsx('w-full bg-slate-100 rounded-full overflow-hidden', heights[size])}>
        <div
          className={clsx('transition-all duration-300 rounded-full', colors[color], heights[size])}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};
