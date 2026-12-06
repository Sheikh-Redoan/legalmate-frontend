import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/api/queryKeys';
import { useAuthStore } from '@/stores/useAuthStore';
import { clientPortalApi } from '../services/clientPortalApi';
import { AccountHeader } from '../components/AccountHeader';
import { SEOHead } from '@/components/seo/SEOHead';
import { BasicInfoTab } from './tabs/BasicInfoTab';
import { SavedSolicitorsTab } from './tabs/SavedSolicitorsTab';
import { MyEnquiriesTab } from './tabs/MyEnquiriesTab';
import { AppointmentsTab } from './tabs/AppointmentsTab';

const tabs = ['Basic Information', 'Saved Solicitors', 'My Enquiries', 'Appointments'] as const;
export function MyAccountPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>(tabs[0]);
  const { user, token } = useAuthStore();
  const { data, isError, refetch } = useQuery({
    queryKey: [...QUERY_KEYS.clientPortal.account(), user?.id],
    queryFn: clientPortalApi.getAccountData,
    enabled: !!token && user?.role === 'client' && tab !== tabs[0],
    retry: false,
  });
  if (!token || !user) return <Navigate to="/login" replace />;
  if (user.role !== 'client') return <Navigate to="/solicitor/portal" replace />;
  return (
    <div className="min-h-[calc(100dvh-5rem)] bg-[#f7f9fc] text-[#102d46]">
      <SEOHead title="My Account" description="Manage your LegalMate account." noIndex />
      <div className="mx-auto max-w-[1170px] px-5 pt-6 pb-12">
        <AccountHeader user={user} />
        <nav aria-label="Account sections" className="mt-3 mb-7 flex overflow-x-auto">
          {tabs.map((item) => (
            <button
              key={item}
              aria-current={tab === item ? 'page' : undefined}
              onClick={() => setTab(item)}
              className={`whitespace-nowrap px-4 py-2 text-sm font-semibold border-b-4 ${tab === item ? 'border-legalBlue' : 'border-transparent'}`}
            >
              {item}
            </button>
          ))}
        </nav>
        {tab === tabs[0] ? (
          <BasicInfoTab user={user} />
        ) : isError ? (
          <div role="alert" className="rounded-xl bg-white border p-6">
            {tab} could not be loaded.{' '}
            <button onClick={() => refetch()} className="underline text-legalBlue">
              Try again
            </button>
          </div>
        ) : !data ? (
          <p role="status">Loading {tab.toLowerCase()}…</p>
        ) : tab === tabs[1] ? (
          <SavedSolicitorsTab saved={data.savedSolicitors} />
        ) : tab === tabs[2] ? (
          <MyEnquiriesTab enquiries={data.enquiries} />
        ) : (
          <AppointmentsTab appointments={data.appointments} />
        )}
      </div>
    </div>
  );
}
