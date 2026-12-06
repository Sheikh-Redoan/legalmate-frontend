import { useState } from 'react';
import { Pencil } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EditBasicInfoModal } from '../../components/Modals/EditBasicInfoModal';
import type { UserSession } from '@/types/auth.types';

export function BasicInfoTab({ user }: { user: UserSession }) {
  const [editing, setEditing] = useState(false);
  return (
    <section className="bg-white rounded-2xl shadow-md border border-slate-200 max-w-[614px] p-5 sm:p-8">
      <div className="flex justify-between gap-3 items-start">
        <div>
          <h2 className="font-serif text-2xl font-semibold">Basic information</h2>
          <p className="mt-1 text-sm text-slate-500">
            Used when you contact solicitors or book consultations.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setEditing(true)}
          leftIcon={<Pencil size={14} />}
        >
          Edit
        </Button>
      </div>
      <dl className="mt-6 border-y divide-y text-sm">
        {[
          ['Full name', user.name],
          ['Phone number', user.phone],
          ['Email', user.email],
        ].map(([label, value]) => (
          <div className="grid grid-cols-[30%_1fr] gap-2 py-4" key={label}>
            <dt className="text-slate-500">{label}</dt>
            <dd className="font-semibold break-words min-w-0">{value || 'Not provided'}</dd>
          </div>
        ))}
      </dl>
      {editing && <EditBasicInfoModal user={user} onClose={() => setEditing(false)} />}
    </section>
  );
}
