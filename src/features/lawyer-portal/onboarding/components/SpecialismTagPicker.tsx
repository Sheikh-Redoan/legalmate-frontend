import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

const COMMON_SPECIALISMS = [
  'Divorce', 'Child Custody', 'Property Sale', 'Property Purchase', 'Leasehold',
  'Freehold', 'Unfair Dismissal', 'TUPE', 'Discrimination', 'Redundancy',
  'Probate', 'Wills', 'Powers of Attorney', 'Personal Injury', 'Clinical Negligence',
  'Immigration', 'Asylum', 'Commercial Leases', 'Company Formation', 'Contract Disputes'
];

interface SpecialismTagPickerProps {
  value: string[];
  onChange: (tags: string[]) => void;
}

export const SpecialismTagPicker: React.FC<SpecialismTagPickerProps> = ({ value, onChange }) => {
  const [custom, setCustom] = useState('');

  const toggle = (tag: string) => {
    if (value.includes(tag)) {
      onChange(value.filter((t) => t !== tag));
    } else {
      onChange([...value, tag]);
    }
  };

  const addCustom = () => {
    const trimmed = custom.trim();
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed]);
    }
    setCustom('');
  };

  return (
    <div className="space-y-4">
      {/* Common tags */}
      <div className="flex flex-wrap gap-2">
        {COMMON_SPECIALISMS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => toggle(tag)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              value.includes(tag)
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Custom input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustom())}
          placeholder="Add custom specialism..."
          className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="button"
          onClick={addCustom}
          className="px-3 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Selected */}
      {value.length > 0 && (
        <div>
          <p className="text-xs font-medium text-gray-500 mb-2">Selected ({value.length})</p>
          <div className="flex flex-wrap gap-2">
            {value.map((tag) => (
              <span key={tag} className="flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-800 text-xs font-medium rounded-full">
                {tag}
                <button type="button" onClick={() => toggle(tag)}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
