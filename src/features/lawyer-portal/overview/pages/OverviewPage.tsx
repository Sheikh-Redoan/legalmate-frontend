import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/api/queryKeys';
import { lawyerPortalApi } from '../../services/lawyerPortalApi';
import { ListingStatusCard } from '../components/ListingStatusCard';
import { ProfileCompletionCard } from '../components/ProfileCompletionCard';
import { MissingInfoChecklist } from '../components/MissingInfoChecklist';
import { ListingActivityCard } from '../components/ListingActivityCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { SEOHead } from '@/components/seo/SEOHead';
import { Link } from 'react-router-dom';
import { MessageSquare, ArrowRight } from 'lucide-react';

export const OverviewPage: React.FC = () => {
  const { data: overview, isLoading } = useQuery({
    queryKey: QUERY_KEYS.lawyerPortal.overview(),
    queryFn: lawyerPortalApi.getOverview,
  });

  console.log('Overview data:', overview);

  const { data: enquiries } = useQuery({
    queryKey: QUERY_KEYS.lawyerPortal.enquiries(),
    queryFn: lawyerPortalApi.getEnquiries,
  });

  if (isLoading || !overview) {
    return (
      <div className="p-6 space-y-4">
        <Skeleton className="h-14 w-full rounded-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-32 w-full rounded-xl" />
      </div>
    );
  }

  const newEnquiries = enquiries?.filter((e) => e.status === 'new') ?? [];

  return (
    <>
      <SEOHead title="Dashboard | LegalMate Solicitor Portal" />
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">Here's how your listing is performing.</p>
        </div>

        {/* Listing status */}
        <ListingStatusCard status={overview.listingStatus} />

        {/* Activity metrics */}
        <ListingActivityCard
          profileViews={overview.profileViews}
          profileViewsTrend={overview.profileViewsTrend}
          totalEnquiries={overview.totalEnquiries}
          newEnquiries={overview.newEnquiries}
          conversionRate={overview.conversionRate}
          responseRate={overview.responseRate}
          avgResponseTime={overview.avgResponseTime}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Profile completion */}
          <div className="space-y-4">
            <ProfileCompletionCard percentage={overview.profileCompletion} />
            <MissingInfoChecklist missingFields={overview.missingFields} />
          </div>

          {/* New enquiries quick view */}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-gray-500" />
                <h3 className="text-sm font-semibold text-gray-700">New Enquiries</h3>
                {newEnquiries.length > 0 && (
                  <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {newEnquiries.length}
                  </span>
                )}
              </div>
              <Link to="/solicitor/portal/enquiries" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {newEnquiries.length === 0 ? (
              <p className="text-sm text-gray-400 py-6 text-center">No new enquiries right now.</p>
            ) : (
              <ul className="space-y-3">
                {newEnquiries.slice(0, 3).map((enq) => (
                  <li key={enq.id} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-gray-50">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs font-bold flex-shrink-0">
                      {enq.clientInitials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{enq.clientName}</p>
                      <p className="text-xs text-gray-500 truncate">{enq.practiceArea}</p>
                    </div>
                    <span className="ml-auto text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium flex-shrink-0">New</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
