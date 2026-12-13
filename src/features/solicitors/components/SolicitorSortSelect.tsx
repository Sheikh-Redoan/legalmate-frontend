import React from 'react';
import { ChevronDown } from 'lucide-react';
import { SolicitorSortBy } from '../../../types/solicitor.types';

interface SolicitorSortSelectProps {
  scoped: boolean;
  value: SolicitorSortBy | string;
  onChange: (value: SolicitorSortBy) => void;
}

export const SolicitorSortSelect: React.FC<SolicitorSortSelectProps> = ({ scoped, value, onChange }) => {
  return (
    <div className="relative inline-flex items-center">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SolicitorSortBy)}
        className="appearance-none bg-white rounded-lg border border-slate-200 hover:border-slate-300 py-2 pl-3.5 pr-8 text-sm font-normal font-['Inter',sans-serif] text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-800 cursor-pointer shadow-xs"
      >
        <option value="best_match">Sort: Best Match</option>
        {scoped && <option value="nearest">Sort: Nearest</option>}
        <option value="rating_desc">Sort: Highest Rated</option>
        <option value="price_asc">Sort: Price Low to High</option>
        <option value="price_desc">Sort: Price High to Low</option>
        <option value="recently_updated">Sort: Recently Updated</option>
      </select>
      <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 pointer-events-none" />
    </div>
  );
};
