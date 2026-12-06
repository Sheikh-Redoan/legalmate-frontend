import React, { useState } from 'react';
import { formatDateUk } from '../../../utils/formatters';
import { Enquiry } from '../../../types/enquiry.types';
import { StatusBadge } from '../../../components/domain/StatusBadge';
import { Button } from '../../../components/ui/Button';
import { EnquiryDetailModal } from './Modals/EnquiryDetailModal';
import { ChevronRight, MessageCircle } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';

export interface EnquiriesTableProps {
  enquiries: Enquiry[];
}

export const EnquiriesTable: React.FC<EnquiriesTableProps> = ({ enquiries }) => {
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  if (enquiries.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-card">
        <MessageCircle className="w-10 h-10 text-slate-300 mx-auto mb-3" />
        <h3 className="text-base font-bold font-serif text-slate-900">No Enquiries Submitted Yet</h3>
        <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">
          When you submit an enquiry to a solicitor, you can track progress here.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100 text-xs">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-3.5 text-left">Solicitor / Firm</th>
                <th className="px-5 py-3.5 text-left">Subject</th>
                <th className="px-5 py-3.5 text-left">Practice area</th>
                <th className="px-5 py-3.5 text-left hidden sm:table-cell">Submitted</th>
                <th className="px-5 py-3.5 text-left">Status</th>
                <th>
                  <span className="sr-only">Details</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {enquiries.map((enq) => (
                <tr key={enq.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={enq.solicitorName} src={enq.solicitorAvatar} />
                      <div>
                        <p className="font-serif font-semibold text-base">{enq.solicitorName}</p>
                        <p className="text-slate-500">Ref {enq.reference || enq.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 max-w-xs truncate">{enq.subject || 'Not provided'}</td>
                  <td className="px-5 py-4">{enq.practiceArea}</td>
                  <td className="px-5 py-4 hidden sm:table-cell text-slate-500">
                    {formatDateUk(enq.createdAt)}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={enq.status} compact />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`View enquiry ${enq.reference || enq.id}`}
                      onClick={() => setSelectedEnquiry(enq)}
                    >
                      <ChevronRight size={18} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <EnquiryDetailModal
        enquiry={selectedEnquiry}
        isOpen={Boolean(selectedEnquiry)}
        onClose={() => setSelectedEnquiry(null)}
      />
    </>
  );
};
