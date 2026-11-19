import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'flat' | 'interactive' | 'bordered';
}

export const Card: React.FC<CardProps> = ({
  className,
  variant = 'default',
  children,
  ...props
}) => {
  const variants = {
    default: 'bg-white rounded-xl border border-slate-200/80 shadow-card',
    flat: 'bg-slate-50 rounded-xl border border-slate-200',
    interactive:
      'bg-white rounded-xl border border-slate-200/80 shadow-card hover:border-slate-300 hover:shadow-md transition-all cursor-pointer',
    bordered: 'bg-white rounded-xl border-2 border-slate-200',
  };

  return (
    <div className={twMerge(clsx(variants[variant], className))} {...props}>
      {children}
    </div>
  );
};
