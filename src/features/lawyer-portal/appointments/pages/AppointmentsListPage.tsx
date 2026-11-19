import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/api/queryKeys';
import { lawyerPortalApi } from '../../services/lawyerPortalApi';
import type { LawyerAppointment } from '../../services/lawyerPortalApi';
import { AppointmentGridCard } from '../components/AppointmentGridCard';
import { RescheduleModal } from '../components/Modals/RescheduleModal';
import { RejectModal } from '../components/Modals/RejectModal';
import { Skeleton } from '@/components/ui/Skeleton';
import { SEOHead } from '@/components/seo/SEOHead';

type ModalState = { type: 'reschedule' | 'reject'; appointment: LawyerAppointment } | null;

export const AppointmentsListPage: React.FC = () => {
  const [modal, setModal] = useState<ModalState>(null);
  const [selected, setSelected] = useState<LawyerAppointment | null>(null);

  const { data: appointments = [], isLoading } = useQuery({
    queryKey: QUERY_KEYS.lawyerPortal.appointments(),
    queryFn: lawyerPortalApi.getAppointments,
  });

  const upcoming = appointments.filter((a) => a.status === 'confirmed' || a.status === 'pending');
  const past = appointments.filter((a) => a.status === 'completed' || a.status === 'cancelled');

  return (
    <>
      <SEOHead title="Appointments | Solicitor Portal" />
      <div className="p-6 space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Appointments</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage your scheduled consultations.</p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-44 rounded-xl" />)}
          </div>
        ) : (
          <>
            {/* Upcoming */}
            {upcoming.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-4">Upcoming</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {upcoming.map((appt) => (
                    <AppointmentGridCard
                      key={appt.id}
                      appointment={appt}
                      onClick={() => setSelected(appt)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Past */}
            {past.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-4">Past</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 opacity-70">
                  {past.map((appt) => (
                    <AppointmentGridCard
                      key={appt.id}
                      appointment={appt}
                      onClick={() => setSelected(appt)}
                    />
                  ))}
                </div>
              </div>
            )}

            {appointments.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                <p>No appointments yet.</p>
              </div>
            )}
          </>
        )}
      </div>

      {modal?.type === 'reschedule' && (
        <RescheduleModal
          isOpen
          onClose={() => setModal(null)}
          clientName={modal.appointment.clientName}
          onConfirm={(date, time) => {
            console.log('Reschedule', modal.appointment.id, date, time);
            setModal(null);
          }}
        />
      )}

      {modal?.type === 'reject' && (
        <RejectModal
          isOpen
          onClose={() => setModal(null)}
          clientName={modal.appointment.clientName}
          onConfirm={(reason) => {
            console.log('Cancel', modal.appointment.id, reason);
            setModal(null);
          }}
        />
      )}
    </>
  );
};
