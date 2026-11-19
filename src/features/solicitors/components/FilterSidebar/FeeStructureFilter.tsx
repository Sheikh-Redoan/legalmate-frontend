import React from 'react';
import { Checkbox } from '../../../../components/ui/Checkbox';

interface FeeStructureFilterProps {
  freeConsultation: boolean;
  legalAid: boolean;
  onFreeConsultationChange: (val: boolean) => void;
  onLegalAidChange: (val: boolean) => void;
}

export const FeeStructureFilter: React.FC<FeeStructureFilterProps> = ({
  freeConsultation,
  legalAid,
  onFreeConsultationChange,
  onLegalAidChange,
}) => {
  return (
    <div className="space-y-2.5">
      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
        Fee Structure
      </label>
      <div className="space-y-2">
        <Checkbox
          checked={freeConsultation}
          onChange={(e) => onFreeConsultationChange(e.target.checked)}
          label={<span className="text-xs">Free Initial Consultation</span>}
        />
        <Checkbox
          checked={legalAid}
          onChange={(e) => onLegalAidChange(e.target.checked)}
          label={<span className="text-xs">Legal Aid Available</span>}
        />
      </div>
    </div>
  );
};
