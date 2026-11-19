import React from 'react';
import { User, Phone, Mail, Edit3, ShieldCheck } from 'lucide-react';
import { Avatar } from '../../../components/ui/Avatar';
import { Button } from '../../../components/ui/Button';
import { ClientProfile } from '../../../types/clientPortal.types';

export interface AccountHeaderProps {
  profile: ClientProfile;
  onEditClick: () => void;
}

export const AccountHeader: React.FC<AccountHeaderProps> = ({ profile, onEditClick }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <Avatar
            name={profile.fullName}
            initials="AM"
            size="xl"
            className="shadow-sm"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold font-serif text-slate-900">
                {profile.fullName}
              </h1>
              <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>Verified Client</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                {profile.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                {profile.email}
              </span>
            </div>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={onEditClick}
          leftIcon={<Edit3 className="w-3.5 h-3.5" />}
        >
          Edit Details
        </Button>
      </div>
    </div>
  );
};
