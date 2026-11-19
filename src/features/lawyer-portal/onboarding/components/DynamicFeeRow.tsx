import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface FeeRow {
  type: string;
  description: string;
  from?: number;
  to?: number;
}

interface DynamicFeeRowProps {
  value: FeeRow[];
  onChange: (rows: FeeRow[]) => void;
}

const FEE_TYPES = ['Fixed Fee', 'Hourly Rate', 'No Win No Fee', 'Free Consultation', 'Retainer'];

export const DynamicFeeRow: React.FC<DynamicFeeRowProps> = ({ value, onChange }) => {
  const addRow = () => {
    onChange([...value, { type: 'Fixed Fee', description: '' }]);
  };

  const removeRow = (idx: number) => {
    onChange(value.filter((_, i) => i !== idx));
  };

  const updateRow = (idx: number, patch: Partial<FeeRow>) => {
    onChange(value.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  };

  return (
    <div className="space-y-3">
      {value.map((row, idx) => (
        <div key={idx} className="grid grid-cols-12 gap-3 items-start p-3 bg-gray-50 rounded-lg border border-gray-200">
          <div className="col-span-3">
            <select
              value={row.type}
              onChange={(e) => updateRow(idx, { type: e.target.value })}
              className="w-full text-sm border border-gray-200 rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {FEE_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="col-span-5">
            <input
              type="text"
              value={row.description}
              onChange={(e) => updateRow(idx, { description: e.target.value })}
              placeholder="e.g. Standard conveyancing"
              className="w-full text-sm border border-gray-200 rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="col-span-2">
            <input
              type="number"
              value={row.from ?? ''}
              onChange={(e) => updateRow(idx, { from: e.target.value ? Number(e.target.value) : undefined })}
              placeholder="From £"
              className="w-full text-sm border border-gray-200 rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="col-span-1">
            <button
              type="button"
              onClick={() => removeRow(idx)}
              className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addRow}
        className="flex items-center gap-2 text-sm text-blue-700 font-medium hover:text-blue-800 transition-colors"
      >
        <Plus className="w-4 h-4" />
        Add fee structure
      </button>
    </div>
  );
};
