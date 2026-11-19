import React from 'react';
import { Phone, Mail, Video } from 'lucide-react';
import { clsx } from 'clsx';
import { PreferredContactMethod } from '../../../types/enquiry.types';

interface ContactMethodRadioProps {
  value: PreferredContactMethod;
  onChange: (val: PreferredContactMethod) => void;
}

export const ContactMethodRadio: React.FC<ContactMethodRadioProps> = ({ value, onChange }) => {
  const options: { id: PreferredContactMethod; label: string; icon: React.ReactNode }[] = [
    { id: 'phone', label: 'Phone Call', icon: <Phone className="w-3.5 h-3.5" /> },
    { id: 'email', label: 'Email', icon: <Mail className="w-3.5 h-3.5" /> },
    { id: 'video', label: 'Video Call', icon: <Video className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-slate-700">
        Preferred Contact Method <span className="text-red-500">*</span>
      </label>
      <div className="grid grid-cols-3 gap-2">
        {options.map((opt) => {
          const isSelected = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              className={clsx(
                'flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold border transition-all',
                isSelected
                  ? 'bg-brand-50 border-brand-600 text-brand-900 ring-1 ring-brand-600'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              )}
            >
              {opt.icon}
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
