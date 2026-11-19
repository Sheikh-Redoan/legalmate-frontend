import React from 'react';
import { CheckCircle2, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { Modal } from '../../../components/ui/Modal';
import { Button } from '../../../components/ui/Button';
import { Solicitor } from '../../../types/solicitor.types';

export interface EnquirySuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  solicitor: Solicitor;
  clientEmail: string;
}

export const EnquirySuccessModal: React.FC<EnquirySuccessModalProps> = ({
  isOpen,
  onClose,
  solicitor,
  clientEmail,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="md">
      <div className="text-center py-3">
        <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <h3 className="text-xl font-bold font-serif text-slate-900">
          Enquiry Sent to {solicitor.name}
        </h3>

        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          Your enquiry has been securely forwarded to <strong>{solicitor.firmName}</strong>. A confirmation copy has been sent to <span className="font-medium text-slate-900">{clientEmail}</span>.
        </p>

        {/* Expectation Box */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mt-5 text-left text-xs space-y-2.5">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <Clock className="w-4 h-4 text-brand-700" />
            <span>Expected Response: {solicitor.averageResponseTime}</span>
          </div>
          <p className="text-slate-600">
            The firm's admissions team will review your enquiry details and get in touch via your preferred contact method.
          </p>
          <div className="flex items-center gap-1.5 text-emerald-700 font-medium pt-1 border-t border-slate-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>All communications protected by legal professional privilege.</span>
          </div>
        </div>

        <div className="mt-6">
          <Button variant="primary" className="w-full" onClick={onClose} rightIcon={<ArrowRight className="w-4 h-4" />}>
            Done
          </Button>
        </div>
      </div>
    </Modal>
  );
};
