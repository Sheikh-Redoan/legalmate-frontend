import React from 'react';
import { Video, Calendar, Clock, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';
import { Modal } from '../../../../components/ui/Modal';
import { Appointment } from '../../../../types/clientPortal.types';
import { Button } from '../../../../components/ui/Button';
import { StatusBadge } from '../../../../components/domain/StatusBadge';
import { formatDateUk } from '../../../../utils/formatters';

export interface AppointmentDetailModalProps {
  appointment: Appointment | null;
  isOpen: boolean;
  onClose: () => void;
}

export const AppointmentDetailModal: React.FC<AppointmentDetailModalProps> = ({
  appointment,
  isOpen,
  onClose,
}) => {
  if (!appointment) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Consultation Details"
      description="Scheduled legal conference with your instructed solicitor."
      maxWidth="md"
    >
      <div className="space-y-5 pt-2">
        <div className="flex items-center justify-between p-4 bg-brand-50/60 border border-brand-100 rounded-xl">
          <div>
            <p className="text-xs text-brand-700 font-medium">Solicitor</p>
            <p className="text-sm font-bold text-slate-900">{appointment.solicitorName}</p>
            <p className="text-xs text-slate-600">{appointment.firmName}</p>
          </div>
          <StatusBadge status={appointment.status} />
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
            <span className="text-slate-400 font-medium flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> Date
            </span>
            <p className="font-bold text-slate-900">{formatDateUk(appointment.date)}</p>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
            <span className="text-slate-400 font-medium flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Time Slot
            </span>
            <p className="font-bold text-slate-900">{appointment.timeSlot}</p>
          </div>
        </div>

        {appointment.type === 'video' && appointment.meetingLink && (
          <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
              <Video className="w-4 h-4 text-emerald-700" />
              <span>Secure Video Conference Link</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Click the link below when your appointment begins. No software download required; runs directly in your browser.
            </p>
            <a
              href={appointment.meetingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full"
            >
              <Button variant="primary" size="sm" className="w-full" rightIcon={<ExternalLink className="w-3.5 h-3.5" />}>
                Join Video Meeting
              </Button>
            </a>
          </div>
        )}

        {appointment.notes && (
          <div className="text-xs text-slate-600 p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <p className="font-semibold text-slate-800 mb-1">Appointment Agenda & Notes:</p>
            <p>{appointment.notes}</p>
          </div>
        )}

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Encrypted Legal Consultation Channel</span>
        </div>
      </div>
    </Modal>
  );
};
