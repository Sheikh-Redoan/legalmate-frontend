import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/api/queryKeys';
import { clientPortalApi } from '../services/clientPortalApi';
import { AccountHeader } from '../components/AccountHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { SEOHead } from '@/components/seo/SEOHead';
import type { ClientAccountData } from '@/types/clientPortal.types';
import { User, Bookmark, MessageSquare, Calendar } from 'lucide-react';
import { BasicInfoTab } from './tabs/BasicInfoTab';
import { SavedSolicitorsTab } from './tabs/SavedSolicitorsTab';
import { MyEnquiriesTab } from './tabs/MyEnquiriesTab';
import { AppointmentsTab } from './tabs/AppointmentsTab';

type TabKey = 'info' | 'saved' | 'enquiries' | 'appointments';

const TABS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'info', label: 'Basic Info', icon: <User className="w-4 h-4" /> },
  { key: 'saved', label: 'Saved Solicitors', icon: <Bookmark className="w-4 h-4" /> },
  { key: 'enquiries', label: 'My Enquiries', icon: <MessageSquare className="w-4 h-4" /> },
  { key: 'appointments', label: 'Appointments', icon: <Calendar className="w-4 h-4" /> },
];

export const MyAccountPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('info');

  const { data: account, isLoading } = useQuery<ClientAccountData>({
    queryKey: QUERY_KEYS.clientPortal.account(),
    queryFn: clientPortalApi.getAccountData,
  });

  if (isLoading || !account) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-12 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  // Adapt data for AccountHeader
  const headerAccount = {
    ...account,
    name: account.profile.fullName,
    email: account.profile.email,
    phone: account.profile.phone,
  };

  return (
    <>
      <SEOHead title="My Account | LegalMate" description="Manage your LegalMate client portal account." />
      <div className="min-h-screen bg-gray-50">
        <AccountHeader profile={account.profile} onEditClick={() => {}} />

        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Tab nav */}
          <div className="border-b border-gray-200 mb-8">
            <nav className="-mb-px flex gap-1 overflow-x-auto">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2 whitespace-nowrap px-4 pb-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.key
                      ? 'border-blue-700 text-blue-700'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab content */}
          {activeTab === 'info' && <BasicInfoTab account={headerAccount as any} />}
          {activeTab === 'saved' && <SavedSolicitorsTab saved={account.savedSolicitors} />}
          {activeTab === 'enquiries' && <MyEnquiriesTab enquiries={account.enquiries} />}
          {activeTab === 'appointments' && (
            <AppointmentsTab
              appointments={account.appointments.map((a) => ({
                ...a,
                time: a.timeSlot,
                method: a.type,
                practiceArea: 'Legal Consultation',
              }))}
            />
          )}
        </div>
      </div>
    </>
  );
};
