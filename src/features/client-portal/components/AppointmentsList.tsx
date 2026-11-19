import React, { useState } from 'react';
import { Calendar, Clock, Video, Phone, MapPin, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { AppointmentDetailModal } from './Modals/AppointmentDetailModal';
import type { ClientAppointment } from '@/types/clientPortal.types';

interface AppointmentsListProps {
  appointments: ClientAppointment[];
}

const methodIcon = (method: string) => {
  if (method === 'video') return <Video className="w-4 h-4" />;
  if (method === 'phone') return <Phone className="w-4 h-4" />;
  return <MapPin className="w-4 h-4" />;
};

const statusConfig: Record<string, { label: string; color: string }> = {
  upcoming: { label: 'Upcoming', color: 'bg-blue-100 text-blue-800' },
  completed: { label: 'Completed', color: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-800' },
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
};

export const AppointmentsList: React.FC<AppointmentsListProps> = ({ appointments }) => {
  const [selected, setSelected] = useState<ClientAppointment | null>(null);

  if (appointments.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
        <p className="text-lg font-medium">No appointments yet</p>
        <p className="text-sm mt-1">Book a consultation with a solicitor to get started.</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3">
        {appointments.map((appt) => {
          const cfg = statusConfig[appt.status] ?? { label: appt.status, color: 'bg-gray-100 text-gray-700' };
          return (
            <Card
              key={appt.id}
              className="p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelected(appt)}
            >
              <div className="flex items-center gap-4">
                <Avatar name={appt.solicitorName} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <p className="font-semibold text-navy-900 truncate">{appt.solicitorName}</p>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cfg.color}`}>{cfg.label}</span>
                  </div>
                  <p className="text-sm text-gray-500 truncate">{appt.practiceArea}</p>
                  <div className="flex items-center gap-4 mt-1 text-xs text-gray-500 flex-wrap">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {appt.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {appt.time}
                    </span>
                    <span className="flex items-center gap-1 capitalize">
                      {methodIcon(appt.method)}
                      {appt.method}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
              </div>
            </Card>
          );
        })}
      </div>

      {selected && (
        <AppointmentDetailModal
          appointment={selected}
          isOpen={!!selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
};
