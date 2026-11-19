import React from 'react';
import { Check, X, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface EnquiryActionButtonsProps {
  status: string;
  onAccept: () => void;
  onDecline: () => void;
  onRespond: () => void;
  loading?: boolean;
}

export const EnquiryActionButtons: React.FC<EnquiryActionButtonsProps> = ({
  status,
  onAccept,
  onDecline,
  onRespond,
  loading = false,
}) => {
  if (status === 'closed' || status === 'declined') return null;

  if (status === 'accepted' || status === 'viewed') {
    return (
      <Button onClick={onRespond} isLoading={loading}>
        <MessageSquare className="w-4 h-4 mr-2" />
        Send Response
      </Button>
    );
  }

  if (status === 'responded') {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-gray-500">
        <Check className="w-4 h-4 text-emerald-500" />
        Response sent
      </span>
    );
  }

  // new / default
  return (
    <div className="flex items-center gap-3">
      <Button variant="outline" onClick={onDecline} isLoading={loading}>
        <X className="w-4 h-4 mr-1.5" />
        Decline
      </Button>
      <Button onClick={onAccept} isLoading={loading}>
        <Check className="w-4 h-4 mr-1.5" />
        Accept
      </Button>
    </div>
  );
};
