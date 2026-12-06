import { Modal } from '@/components/ui/Modal';
import { formatDateUk } from '@/utils/formatters';
import type { Appointment } from '@/types/clientPortal.types';

export function AppointmentDetailModal({
  appointment: a,
  isOpen,
  onClose,
}: {
  appointment: Appointment;
  isOpen: boolean;
  onClose: () => void;
}) {
  const fields = [
    ['Solicitor', a.firmName || a.solicitorName],
    [
      'Type',
      `${a.type.replace('_', ' ')} consultation${a.durationMinutes ? ` (${a.durationMinutes} minutes)` : ''}`,
    ],
    ['Date & time', `${formatDateUk(a.date)} at ${a.timeSlot}`],
    ['Status', a.status],
    ['Fee', a.feeDescription || 'Not provided'],
    ...(a.type === 'video'
      ? ([
          [
            'Video link',
            a.meetingLink && /^https:\/\//i.test(a.meetingLink) ? (
              <a className="underline" href={a.meetingLink} target="_blank" rel="noreferrer">
                Join video consultation
              </a>
            ) : (
              'Not yet available'
            ),
          ],
        ] as const)
      : []),
    ...(a.locationAddress ? [['Location', a.locationAddress]] : []),
    ['Notes', a.notes || 'None provided'],
  ] as const;
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Appointment ${a.reference || a.id}`} maxWidth="lg">
      <dl className="border-t pt-5 space-y-3 text-sm">
        {fields.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[26%_1fr] gap-3">
            <dt className="text-slate-500">{label}</dt>
            <dd className="font-semibold first-letter:uppercase break-words">{value}</dd>
          </div>
        ))}
      </dl>
    </Modal>
  );
}
