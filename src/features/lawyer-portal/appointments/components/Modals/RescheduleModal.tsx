import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface RescheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (date: string, time: string) => void;
  clientName: string;
}

export const RescheduleModal: React.FC<RescheduleModalProps> = ({ isOpen, onClose, onConfirm, clientName }) => {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Reschedule with ${clientName}`}>
      <div className="space-y-4 py-2">
        <p className="text-sm text-gray-600">Choose a new date and time for this appointment.</p>
        <Input
          label="New Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <Input
          label="New Time"
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button
            onClick={() => { onConfirm(date, time); onClose(); }}
            disabled={!date || !time}
          >
            Confirm Reschedule
          </Button>
        </div>
      </div>
    </Modal>
  );
};
