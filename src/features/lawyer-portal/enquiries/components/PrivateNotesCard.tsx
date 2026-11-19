import React, { useState } from 'react';
import { FileText, Save } from 'lucide-react';

interface PrivateNotesCardProps {
  notes?: string;
  onSave: (notes: string) => void;
}

export const PrivateNotesCard: React.FC<PrivateNotesCardProps> = ({ notes = '', onSave }) => {
  const [value, setValue] = useState(notes);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave(value);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-3">
        <FileText className="w-4 h-4 text-amber-700" />
        <h3 className="text-sm font-semibold text-amber-800">Private Notes</h3>
        <span className="text-xs text-amber-600">(Not visible to client)</span>
      </div>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={4}
        placeholder="Add private notes about this enquiry..."
        className="w-full text-sm border border-amber-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
      />
      <div className="flex justify-end mt-2">
        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 text-xs font-medium text-amber-800 hover:text-amber-900 transition-colors"
        >
          <Save className="w-3.5 h-3.5" />
          {saved ? 'Saved!' : 'Save notes'}
        </button>
      </div>
    </div>
  );
};
