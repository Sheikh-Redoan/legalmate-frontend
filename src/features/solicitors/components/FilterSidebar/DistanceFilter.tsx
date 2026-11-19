import React from 'react';
import { DISTANCE_OPTIONS } from '../../../../config/constants';

interface DistanceFilterProps {
  location: string;
  distance?: number;
  onLocationChange: (loc: string) => void;
  onDistanceChange: (dist?: number) => void;
}

export const DistanceFilter: React.FC<DistanceFilterProps> = ({
  location,
  distance,
  onLocationChange,
  onDistanceChange,
}) => {
  return (
    <div className="space-y-2">
      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
        Location & Radius
      </label>
      <input
        type="text"
        placeholder="e.g. Manchester, London, EC2"
        value={location}
        onChange={(e) => onLocationChange(e.target.value)}
        className="w-full text-xs rounded-lg border border-slate-300 py-2 px-2.5 bg-white text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
      />
      <select
        value={distance || ''}
        onChange={(e) => onDistanceChange(e.target.value ? Number(e.target.value) : undefined)}
        className="w-full text-xs rounded-lg border border-slate-300 py-2 px-2.5 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
      >
        <option value="">Any distance</option>
        {DISTANCE_OPTIONS.map((d) => (
          <option key={d.value} value={d.value}>
            {d.label}
          </option>
        ))}
      </select>
    </div>
  );
};
