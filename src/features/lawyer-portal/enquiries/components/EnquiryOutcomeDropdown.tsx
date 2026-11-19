import React from 'react';
import { ChevronDown } from 'lucide-react';

interface EnquiryOutcomeDropdownProps {
  value?: string;
  onChange: (value: string) => void;
}

const OPTIONS = [
  { value: '', label: 'Set outcome...' },
  { value: 'converted', label: '✅ Converted to client' },
  { value: 'not_converted', label: '❌ Not converted' },
  { value: 'pending', label: '⏳ Pending decision' },
];

export const EnquiryOutcomeDropdown: React.FC<EnquiryOutcomeDropdownProps> = ({ value, onChange }) => {
  return (
    <div className="relative">
      <select
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
      >
        {OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
    </div>
  );
};
