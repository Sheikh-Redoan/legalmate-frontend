import React from 'react';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface RescheduleBannerProps {
  clientName: string;
  onAccept: () => void;
  onReject: () => void;
}

export const RescheduleBanner: React.FC<RescheduleBannerProps> = ({ clientName, onAccept, onReject }) => (
  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-4 flex-wrap">
    <div className="flex items-center gap-2 flex-1">
      <RefreshCw className="w-5 h-5 text-amber-600" />
      <div>
        <p className="text-sm font-medium text-amber-800">Reschedule requested</p>
        <p className="text-xs text-amber-700">{clientName} has requested a new time for this appointment.</p>
      </div>
    </div>
    <div className="flex gap-2">
      <Button variant="outline" size="sm" onClick={onReject}>Reject</Button>
      <Button size="sm" onClick={onAccept}>Accept</Button>
    </div>
  </div>
);
