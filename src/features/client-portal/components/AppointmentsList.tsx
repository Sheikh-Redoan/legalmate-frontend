import { useState } from 'react';
import { Video, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/domain/StatusBadge';
import { formatDateUk } from '@/utils/formatters';
import type { Appointment } from '@/types/clientPortal.types';
import { AppointmentDetailModal } from './Modals/AppointmentDetailModal';

export function AppointmentsList({ appointments }: { appointments: Appointment[] }) {
  const [selected, setSelected] = useState<Appointment | null>(null);
  if (!appointments.length)
    return <p className="rounded-xl bg-white border p-6">No appointments yet.</p>;
  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        {appointments.map((a) => (
          <article
            key={a.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-md text-sm"
          >
            <div className="flex items-start gap-3">
              <span className="p-3.5 rounded-xl bg-legalBlue text-white">
                {a.type === 'video' ? <Video size={18} /> : <Calendar size={18} />}
              </span>
              <div className="flex-1">
                <h3 className="font-serif text-lg font-semibold">
                  {formatDateUk(a.date)} · {a.timeSlot}
                </h3>
                <p className="capitalize text-slate-500">
                  {a.type.replace('_', ' ')} consultation
                  {a.durationMinutes ? ` · ${a.durationMinutes} min` : ''}
                </p>
              </div>
              <StatusBadge status={a.status} compact />
            </div>
            <p className="mt-4">
              With <strong>{a.solicitorName}</strong>, {a.firmName}
            </p>
            <p className="text-slate-500">
              Ref {a.reference || a.id}
              {a.feeDescription && ` · ${a.feeDescription}`}
            </p>
            <div className="mt-4 border-t pt-4 flex flex-wrap items-center gap-2">
              <Button size="sm" variant="outline" onClick={() => setSelected(a)}>
                View details
              </Button>
              {!['cancelled', 'completed'].includes(a.status) && (
                <span className="text-xs text-slate-500">Contact the firm to cancel.</span>
              )}
            </div>
          </article>
        ))}
      </div>
      {selected && (
        <AppointmentDetailModal appointment={selected} isOpen onClose={() => setSelected(null)} />
      )}
    </>
  );
}
