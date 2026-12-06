import { Link } from 'react-router-dom';
import { CircleCheck } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Avatar } from '@/components/ui/Avatar';
import { StatusBadge } from '@/components/domain/StatusBadge';
import { formatDateTimeUk } from '@/utils/formatters';
import type { Enquiry } from '@/types/enquiry.types';

export function EnquiryDetailModal({
  enquiry,
  isOpen,
  onClose,
}: {
  enquiry: Enquiry | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!enquiry) return null;
  const ref = enquiry.reference || enquiry.id;
  const step = { requested: 0, pending: 1, responded: 2, accepted: 2, completed: 3, declined: 3 }[
    enquiry.status
  ];
  const fields = [
    ['Subject', enquiry.subject],
    ['Practice area', enquiry.practiceArea],
    ['Submitted', formatDateTimeUk(enquiry.createdAt)],
    ['Reference', ref],
    ['Your name', enquiry.clientName],
    ['Contact', [enquiry.clientEmail, enquiry.clientPhone].filter(Boolean).join(' · ')],
  ];
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Enquiry ${ref}`}
      maxWidth="2xl"
      footer={
        <Link
          className="rounded-lg border px-4 py-2 font-semibold"
          to={`/solicitors/${enquiry.solicitorId}`}
        >
          View solicitor profile
        </Link>
      }
    >
      <div className="space-y-5 border-t pt-5 text-sm text-[#102d46]">
        <div className="flex items-center gap-3">
          <Avatar name={enquiry.solicitorName} src={enquiry.solicitorAvatar} />
          <div className="flex-1">
            <h4 className="font-serif font-semibold text-lg">{enquiry.solicitorName}</h4>
            <p className="text-slate-500">
              {[enquiry.solicitorPhone, enquiry.solicitorEmail].filter(Boolean).join(' · ') ||
                enquiry.firmName}
            </p>
          </div>
          <StatusBadge status={enquiry.status} compact />
        </div>
        <ol className="grid grid-cols-4 gap-1">
          {['Sent', 'Pending', 'Responded', 'Closed'].map((label, i) => (
            <li
              key={label}
              className={`border-t-[6px] rounded-sm text-center pt-1 ${i <= step ? 'border-[#102d46]' : 'border-slate-200 text-slate-500'}`}
            >
              {label}
            </li>
          ))}
        </ol>
        <dl className="grid sm:grid-cols-2 gap-4 p-4 bg-slate-50 rounded-xl">
          {fields.map(([label, value]) => (
            <div key={label}>
              <dt className="text-slate-500">{label}</dt>
              <dd className="font-semibold break-words">{value || 'Not provided'}</dd>
            </div>
          ))}
        </dl>
        <div>
          <h4 className="text-slate-500 mb-2">Your message</h4>
          <p className="rounded-xl border p-4 whitespace-pre-wrap">{enquiry.summary}</p>
        </div>
        {enquiry.status === 'responded' && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex gap-3 text-emerald-900">
            <CircleCheck size={18} />
            <div>
              <strong>The solicitor has responded</strong>
              <p>Check your email or phone for their reply.</p>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
