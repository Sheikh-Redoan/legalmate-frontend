import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SolicitorSortSelectProps {
  value: string;
  onChange: (value: any) => void;
}

export const SolicitorSortSelect: React.FC<SolicitorSortSelectProps> = ({ value, onChange }) => {
  return (
    <div className="relative inline-flex items-center">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-white rounded-lg border border-slate-200 hover:border-slate-300 py-2 pl-3.5 pr-8 text-sm font-normal font-['Inter',sans-serif] text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-800 cursor-pointer shadow-xs"
      >
        <option value="recommended">Sort: Best Match</option>
        <option value="rating">Sort: Highest Rated</option>
        <option value="distance">Sort: Nearest Distance</option>
        <option value="price_low">Sort: Price Low to High</option>
        <option value="price_high">Sort: Price High to Low</option>
      </select>
      <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 pointer-events-none" />
    </div>
  );
};
