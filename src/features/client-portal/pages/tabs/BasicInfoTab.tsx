import React, { useState } from 'react';
import { User, Mail, Phone, Edit2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EditBasicInfoModal } from '../../components/Modals/EditBasicInfoModal';
import type { ClientAccount } from '@/types/clientPortal.types';

interface BasicInfoTabProps {
  account: ClientAccount;
}

export const BasicInfoTab: React.FC<BasicInfoTabProps> = ({ account }) => {
  const [editOpen, setEditOpen] = useState(false);

  const fields = [
    { icon: <User className="w-4 h-4" />, label: 'Full Name', value: account.name },
    { icon: <Mail className="w-4 h-4" />, label: 'Email Address', value: account.email },
    { icon: <Phone className="w-4 h-4" />, label: 'Phone Number', value: account.phone },
  ];

  return (
    <div className="max-w-xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
        <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
          <Edit2 className="w-4 h-4 mr-1.5" />
          Edit
        </Button>
      </div>

      <Card className="divide-y divide-gray-100">
        {fields.map((f) => (
          <div key={f.label} className="flex items-center gap-4 p-4">
            <span className="text-gray-400 flex-shrink-0">{f.icon}</span>
            <div className="min-w-0">
              <p className="text-xs text-gray-500 mb-0.5">{f.label}</p>
              <p className="text-sm font-medium text-gray-900 truncate">{f.value || '—'}</p>
            </div>
          </div>
        ))}
      </Card>

      <EditBasicInfoModal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        profile={account.profile}
        onSave={() => setEditOpen(false)}
      />
    </div>
  );
};
