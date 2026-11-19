import React from 'react';
import { Checkbox } from '../../../../components/ui/Checkbox';

interface AvailabilityFilterProps {
  sraVerifiedOnly: boolean;
  videoOnly: boolean;
  onSraVerifiedChange: (val: boolean) => void;
  onVideoChange: (val: boolean) => void;
}

export const AvailabilityFilter: React.FC<AvailabilityFilterProps> = ({
  sraVerifiedOnly,
  videoOnly,
  onSraVerifiedChange,
  onVideoChange,
}) => {
  return (
    <div className="space-y-2">
      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
        Verification & Format
      </label>
      <div className="space-y-2">
        <Checkbox
          checked={sraVerifiedOnly}
          onChange={(e) => onSraVerifiedChange(e.target.checked)}
          label={<span className="text-xs font-medium">SRA Regulated Only</span>}
        />
        <Checkbox
          checked={videoOnly}
          onChange={(e) => onVideoChange(e.target.checked)}
          label={<span className="text-xs">Video Consultation Available</span>}
        />
      </div>
    </div>
  );
};
