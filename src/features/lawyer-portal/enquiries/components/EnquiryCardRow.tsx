import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Video, Clock, ChevronRight } from 'lucide-react';
import type { LawyerEnquiry } from '../../services/lawyerPortalApi';

interface EnquiryCardRowProps {
  enquiry: LawyerEnquiry;
}

const CONTACT_ICONS = {
  phone: <Phone className="w-3.5 h-3.5" />,
  email: <Mail className="w-3.5 h-3.5" />,
  video: <Video className="w-3.5 h-3.5" />,
};

const STATUS_COLORS: Record<string, string> = {
  new: 'bg-blue-100 text-blue-800',
  viewed: 'bg-gray-100 text-gray-700',
  accepted: 'bg-emerald-100 text-emerald-800',
  declined: 'bg-red-100 text-red-700',
  responded: 'bg-purple-100 text-purple-800',
  closed: 'bg-gray-100 text-gray-500',
};

const URGENCY_COLORS: Record<string, string> = {
  urgent: 'text-red-600 bg-red-50',
  routine: 'text-gray-600 bg-gray-50',
  flexible: 'text-blue-600 bg-blue-50',
};

export const EnquiryCardRow: React.FC<EnquiryCardRowProps> = ({ enquiry }) => {
  const statusColor = STATUS_COLORS[enquiry.status] ?? 'bg-gray-100 text-gray-600';
  const urgencyColor = URGENCY_COLORS[enquiry.urgency] ?? 'text-gray-600 bg-gray-50';

  return (
    <Link
      to={`/solicitor/portal/enquiries/${enquiry.id}`}
      className="block bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-bold flex-shrink-0">
          {enquiry.clientInitials}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <p className="font-semibold text-gray-900">{enquiry.clientName}</p>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${statusColor}`}>
              {enquiry.status}
            </span>
          </div>

          <p className="text-sm text-gray-500 mt-0.5">{enquiry.practiceArea}</p>
          <p className="text-sm text-gray-700 mt-1.5 line-clamp-2">{enquiry.summary}</p>

          <div className="flex items-center gap-4 mt-3 text-xs text-gray-400 flex-wrap">
            <span className="flex items-center gap-1 capitalize">
              {CONTACT_ICONS[enquiry.preferredContact]}
              {enquiry.preferredContact}
            </span>
            <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full capitalize font-medium ${urgencyColor}`}>
              {enquiry.urgency}
            </span>
            <span className="flex items-center gap-1 ml-auto">
              <Clock className="w-3 h-3" />
              {new Date(enquiry.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
            </span>
          </div>
        </div>

        <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0 mt-1" />
      </div>
    </Link>
  );
};
