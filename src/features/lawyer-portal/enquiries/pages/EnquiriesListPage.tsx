import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/api/queryKeys';
import { lawyerPortalApi } from '../../services/lawyerPortalApi';
import { EnquiryCardRow } from '../components/EnquiryCardRow';
import { Skeleton } from '@/components/ui/Skeleton';
import { SEOHead } from '@/components/seo/SEOHead';
import { Search } from 'lucide-react';

const STATUS_FILTERS = ['all', 'new', 'accepted', 'responded', 'closed'];

export const EnquiriesListPage: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const { data: enquiries = [], isLoading } = useQuery({
    queryKey: QUERY_KEYS.lawyerPortal.enquiries(),
    queryFn: lawyerPortalApi.getEnquiries,
  });

  const filtered = enquiries.filter((e) => {
    const matchesStatus = filter === 'all' || e.status === filter;
    const matchesSearch =
      !search ||
      e.clientName.toLowerCase().includes(search.toLowerCase()) ||
      e.practiceArea.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <>
      <SEOHead title="Enquiries | Solicitor Portal" />
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Enquiries</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage and respond to client enquiries.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by client or practice area..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* Status pills */}
          <div className="flex gap-2 flex-wrap">
            {STATUS_FILTERS.map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${
                  filter === s ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-28 w-full rounded-xl" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p>No enquiries found.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((e) => <EnquiryCardRow key={e.id} enquiry={e} />)}
          </div>
        )}
      </div>
    </>
  );
};
