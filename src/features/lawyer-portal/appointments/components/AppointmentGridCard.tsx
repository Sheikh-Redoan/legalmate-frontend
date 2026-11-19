import React from 'react';
import { Video, Phone, MapPin, Calendar, Clock, User } from 'lucide-react';
import type { LawyerAppointment } from '../../services/lawyerPortalApi';

interface AppointmentGridCardProps {
  appointment: LawyerAppointment;
  onClick: () => void;
}

const METHOD_ICONS: Record<string, React.ReactNode> = {
  video: <Video className="w-4 h-4 text-blue-600" />,
  phone: <Phone className="w-4 h-4 text-green-600" />,
  in_person: <MapPin className="w-4 h-4 text-purple-600" />,
};

const STATUS_STYLES: Record<string, string> = {
  confirmed: 'bg-emerald-50 text-emerald-800',
  pending: 'bg-amber-50 text-amber-800',
  completed: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-50 text-red-700',
  rescheduled: 'bg-blue-50 text-blue-800',
};

export const AppointmentGridCard: React.FC<AppointmentGridCardProps> = ({ appointment, onClick }) => {
  const statusStyle = STATUS_STYLES[appointment.status] ?? 'bg-gray-100 text-gray-600';

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-gray-50 rounded-lg">{METHOD_ICONS[appointment.method ?? appointment.type]}</div>
          <span className="text-xs font-medium text-gray-500 capitalize">{appointment.method ?? appointment.type}</span>
        </div>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${statusStyle}`}>
          {appointment.status}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-1">
        <User className="w-3.5 h-3.5 text-gray-400" />
        <p className="text-sm font-semibold text-gray-900">{appointment.clientName}</p>
      </div>

      <div className="flex items-center gap-4 text-xs text-gray-500 mt-2">
        <span className="flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" />
          {appointment.date}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          {appointment.time}
        </span>
      </div>

      {appointment.rescheduleRequested && (
        <div className="mt-3 text-xs text-amber-700 bg-amber-50 px-3 py-1.5 rounded-lg font-medium">
          ⚠️ Reschedule requested
        </div>
      )}

      {appointment.meetingLink && appointment.status === 'confirmed' && (
        <a
          href={appointment.meetingLink}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="mt-3 block text-xs text-blue-700 hover:underline"
        >
          Join meeting →
        </a>
      )}
    </div>
  );
};
