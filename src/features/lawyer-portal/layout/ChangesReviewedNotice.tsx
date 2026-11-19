import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const ChangesReviewedNotice: React.FC = () => (
  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
    <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
    <div>
      <p className="text-sm font-medium text-amber-800">Profile changes are under review</p>
      <p className="text-xs text-amber-700 mt-0.5">
        Your recent edits will go live once our compliance team approves them. This usually takes 1–2 business days.
      </p>
    </div>
  </div>
);
