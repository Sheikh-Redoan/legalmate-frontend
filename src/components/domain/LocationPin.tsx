import React from 'react';
import { MapPin } from 'lucide-react';
import { clsx } from 'clsx';

export interface LocationPinProps {
  city: string;
  postcode?: string;
  distanceMiles?: number;
  className?: string;
}

export const LocationPin: React.FC<LocationPinProps> = ({
  city,
  postcode,
  distanceMiles,
  className,
}) => {
  return (
    <div className={clsx('inline-flex items-center gap-1.5 text-slate-600 text-xs', className)}>
      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
      <span>
        {city}
        {postcode ? `, ${postcode.split(' ')[0]}` : ''}
      </span>
      {distanceMiles !== undefined && (
        <span className="text-brand-700 font-medium">({distanceMiles} miles away)</span>
      )}
    </div>
  );
};
