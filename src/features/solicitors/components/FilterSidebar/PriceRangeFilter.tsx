import React from 'react';

interface PriceRangeFilterProps {
  maxHourlyRate?: number;
  onChange: (val?: number) => void;
}

export const PriceRangeFilter: React.FC<PriceRangeFilterProps> = ({ maxHourlyRate, onChange }) => {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
          Max Hourly Rate
        </label>
        <span className="text-xs font-semibold text-brand-700">
          {maxHourlyRate ? `£${maxHourlyRate}/hr` : 'Any'}
        </span>
      </div>
      <input
        type="range"
        min="150"
        max="450"
        step="25"
        value={maxHourlyRate || 450}
        onChange={(e) => {
          const val = Number(e.target.value);
          onChange(val === 450 ? undefined : val);
        }}
        className="w-full accent-brand-700 cursor-pointer"
      />
      <div className="flex justify-between text-[10px] text-slate-600">
        <span>£150</span>
        <span>£300</span>
        <span>£450+</span>
      </div>
    </div>
  );
};
