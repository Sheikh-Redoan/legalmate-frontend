import React from 'react';
import { X } from 'lucide-react';
import { Solicitor } from '../../../types/solicitor.types';
import { Avatar } from '../../../components/ui/Avatar';

export interface CompareChipProps {
  solicitor: Solicitor;
  onRemove: (id: string) => void;
}

export const CompareChip: React.FC<CompareChipProps> = ({ solicitor, onRemove }) => {
  return (
    <div className="flex items-center gap-2 bg-slate-100/90 border border-slate-200/90 rounded-full py-1 pl-1 pr-2.5 shadow-2xs group">
      <Avatar
        name={solicitor.name}
        initials={solicitor.avatarInitials}
        src={solicitor.avatarUrl}
        size="sm"
      />
      <div className="text-left">
        <p className="text-xs font-bold text-slate-900 leading-none truncate max-w-[120px] sm:max-w-[150px]">
          {solicitor.name}
        </p>
        <p className="text-[10px] text-slate-500 leading-none truncate max-w-[120px] sm:max-w-[150px] mt-0.5">
          {solicitor.firmName}
        </p>
      </div>
      <button
        onClick={() => onRemove(solicitor.id)}
        className="ml-1 text-slate-400 hover:text-slate-700 p-0.5 rounded-full hover:bg-slate-200 transition-colors"
        aria-label={`Remove ${solicitor.name} from comparison`}
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
