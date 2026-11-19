import React from 'react';
import { Star } from 'lucide-react';
import { clsx } from 'clsx';

export interface RatingStarsProps {
  rating: number; // e.g. 4.8
  maxStars?: number;
  size?: 'sm' | 'md' | 'lg';
  showScore?: boolean;
  reviewCount?: number;
  className?: string;
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  maxStars = 5,
  size = 'md',
  showScore = true,
  reviewCount,
  className,
}) => {
  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base font-semibold',
  };

  return (
    <div className={clsx('inline-flex items-center gap-1.5', className)}>
      <div className="flex items-center text-amber-400">
        {Array.from({ length: maxStars }).map((_, i) => {
          const fillPercentage = Math.max(0, Math.min(1, rating - i));
          return (
            <div key={i} className="relative">
              <Star className={clsx(iconSizes[size], 'text-slate-200 fill-slate-200')} />
              {fillPercentage > 0 && (
                <div
                  className="absolute inset-0 overflow-hidden text-amber-400"
                  style={{ width: `${fillPercentage * 100}%` }}
                >
                  <Star className={clsx(iconSizes[size], 'fill-amber-400 text-amber-400')} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {showScore && (
        <span className={clsx('font-bold text-slate-800', textSizes[size])}>
          {rating.toFixed(1)}
        </span>
      )}

      {reviewCount !== undefined && (
        <span className={clsx('text-slate-500 font-normal', textSizes[size])}>
          ({reviewCount})
        </span>
      )}
    </div>
  );
};
