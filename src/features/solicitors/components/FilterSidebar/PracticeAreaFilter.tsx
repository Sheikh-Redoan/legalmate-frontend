import React from 'react';
import { PRACTICE_AREA_LIST } from '../../../../config/constants';

interface PracticeAreaFilterProps {
  selected?: string;
  onChange: (value: string) => void;
}

export const PracticeAreaFilter: React.FC<PracticeAreaFilterProps> = ({ selected, onChange }) => {
  return (
    <div className="space-y-2">
      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
        Practice Area
      </label>
      <select
        value={selected || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-xs rounded-lg border border-slate-300 py-2 px-2.5 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
      >
        <option value="">All Legal Practice Areas</option>
        {PRACTICE_AREA_LIST.map((pa) => (
          <option key={pa} value={pa}>
            {pa}
          </option>
        ))}
      </select>
    </div>
  );
};
