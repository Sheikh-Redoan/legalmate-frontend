import React, { useState } from 'react';
import { formatDateUk } from '../../../utils/formatters';
import { Enquiry } from '../../../types/enquiry.types';
import { StatusBadge } from '../../../components/domain/StatusBadge';
import { Button } from '../../../components/ui/Button';
import { EnquiryDetailModal } from './Modals/EnquiryDetailModal';
import { Eye, MessageCircle } from 'lucide-react';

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
            <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5 text-left">Solicitor & Matter</th>
                <th className="px-5 py-3.5 text-left hidden sm:table-cell">Date Submitted</th>
                <th className="px-5 py-3.5 text-left">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {enquiries.map((enq) => (
                <tr key={enq.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-bold text-slate-900">{enq.solicitorName}</p>
                    <p className="text-slate-500 text-[11px]">{enq.firmName}</p>
                    <p className="text-brand-700 font-medium text-[11px] mt-0.5">{enq.practiceArea}</p>
                  </td>
                  <td className="px-5 py-4 hidden sm:table-cell text-slate-500">
                    {formatDateUk(enq.createdAt)}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={enq.status} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      leftIcon={<Eye className="w-3.5 h-3.5" />}
                      onClick={() => setSelectedEnquiry(enq)}
                    >
                      View Progress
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
