import React from 'react';
import { AppointmentsList } from '../../components/AppointmentsList';
import type { ClientAppointment } from '@/types/clientPortal.types';

interface AppointmentsTabProps {
  appointments: ClientAppointment[];
}

export const AppointmentsTab: React.FC<AppointmentsTabProps> = ({ appointments }) => {
  return (
    <div>
      <h2 className="text-2xl font-serif font-semibold mb-3">{appointments.every(a => a.type === 'video') ? 'Video Consultations' : 'Consultations'} ({appointments.length})</h2>
      <AppointmentsList appointments={appointments} />
    </div>
  );
};
