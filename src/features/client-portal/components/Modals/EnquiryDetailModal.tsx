import React from 'react';
import { Check, Clock, Building, Calendar, Phone, Mail, Video } from 'lucide-react';
import { Modal } from '../../../../components/ui/Modal';
import { Enquiry } from '../../../../types/enquiry.types';
import { StatusBadge } from '../../../../components/domain/StatusBadge';
import { formatDateUk } from '../../../../utils/formatters';

export interface EnquiryDetailModalProps {
  enquiry: Enquiry | null;
  isOpen: boolean;
  onClose: () => void;
}

export const EnquiryDetailModal: React.FC<EnquiryDetailModalProps> = ({
  enquiry,
  isOpen,
  onClose,
}) => {
  if (!enquiry) return null;

  const stages = [
    { title: 'Enquiry Transmitted', date: formatDateUk(enquiry.createdAt), done: true },
    {
      title: 'Law Firm Review',
      date: enquiry.status !== 'requested' ? formatDateUk(enquiry.updatedAt) : 'Pending review',
      done: enquiry.status !== 'requested',
    },
    {
      title: 'Consultation Proposed',
      date: enquiry.status === 'responded' || enquiry.status === 'accepted' ? 'Actioned' : 'Next step',
      done: enquiry.status === 'responded',
    },
    {
      title: 'Formal Instruction',
      date: 'Client care letter',
      done: enquiry.status === 'completed',
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Enquiry Progress #${enquiry.id.toUpperCase()}`}
      description="Track the status of your enquiry with the instructed firm."
      maxWidth="lg"
    >
      <div className="space-y-6 pt-2">
        {/* Recipient Firm Info */}
        <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
          <div>
            <p className="text-xs text-slate-500 font-medium">Assigned Law Practice</p>
            <p className="text-sm font-bold text-slate-900">{enquiry.firmName}</p>
            <p className="text-xs text-brand-700 font-semibold">{enquiry.solicitorName}</p>
          </div>
          <StatusBadge status={enquiry.status} />
        </div>

        {/* 4-Stage Progress Pipeline */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
            Progress Pipeline
          </h4>
          <div className="relative border-l-2 border-brand-200 ml-3 space-y-6">
            {stages.map((stage, idx) => (
              <div key={idx} className="relative pl-6">
                <div
                  className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                    stage.done
                      ? 'bg-brand-700 text-white'
                      : 'bg-white border-2 border-slate-300 text-slate-400'
                  }`}
                >
                  {stage.done ? <Check className="w-3 h-3" /> : idx + 1}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">{stage.title}</p>
                  <p className="text-[11px] text-slate-500">{stage.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enquiry Summary */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
          <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Your Initial Enquiry Notes
          </p>
          <p className="text-xs text-slate-600 leading-relaxed italic">
            "{enquiry.summary}"
          </p>
        </div>
      </div>
    </Modal>
  );
};
