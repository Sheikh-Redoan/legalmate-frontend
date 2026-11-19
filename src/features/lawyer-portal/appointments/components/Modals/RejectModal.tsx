import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

interface RejectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  clientName: string;
}

export const RejectModal: React.FC<RejectModalProps> = ({ isOpen, onClose, onConfirm, clientName }) => {
  const [reason, setReason] = useState('');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Cancel appointment with ${clientName}`}>
      <div className="space-y-4 py-2">
        <p className="text-sm text-gray-600">Please provide a reason for cancellation (optional).</p>
        <Textarea
          label="Reason (optional)"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={3}
          placeholder="e.g. Scheduling conflict, please rebook..."
        />
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" onClick={onClose}>Keep Appointment</Button>
          <Button
            variant="danger"
            onClick={() => { onConfirm(reason); onClose(); }}
          >
            Cancel Appointment
          </Button>
        </div>
      </div>
    </Modal>
  );
};
