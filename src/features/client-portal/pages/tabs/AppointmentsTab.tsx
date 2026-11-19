import React from 'react';
import { AppointmentsList } from '../../components/AppointmentsList';
import type { ClientAppointment } from '@/types/clientPortal.types';

interface AppointmentsTabProps {
  appointments: ClientAppointment[];
}

export const AppointmentsTab: React.FC<AppointmentsTabProps> = ({ appointments }) => {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-6">My Appointments</h2>
      <AppointmentsList appointments={appointments} />
    </div>
  );
};
