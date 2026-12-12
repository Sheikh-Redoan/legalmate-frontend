import { useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Briefcase,
  ChevronRight,
  Clock,
  Inbox,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { clsx } from 'clsx';
import { apiErrorMessage } from '@/api/axiosClient';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Pagination } from '@/components/ui/Pagination';
import { Skeleton } from '@/components/ui/Skeleton';
import { useDebounce } from '@/hooks/useDebounce';
import { getInitials } from '@/utils/formatters';
import { PortalPage } from '../../layout/PortalPage';
import { ContactMethodBadge, EnquiryStatusBadge } from '../components/EnquiryBadges';
import { useSolicitorEnquiries } from '../hooks/useSolicitorEnquiries';
import type { EnquiryFilterStatus, SolicitorEnquiryListItem } from '../types/solicitorEnquiry.types';
import { ENQUIRY_FILTER_TABS, formatEnquiryDate } from '../utils/enquiryUi';

const VALID_STATUSES = new Set<EnquiryFilterStatus>(['all', 'new', 'contacted', 'closed']);

function parseStatusParam(value: string | null): EnquiryFilterStatus {
  return value && VALID_STATUSES.has(value as EnquiryFilterStatus)
    ? (value as EnquiryFilterStatus)
    : 'all';
}

function parsePageParam(value: string | null): number {
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : 1;
}

function EnquiryListSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-card divide-y divide-slate-100">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="p-5 flex items-start gap-4">
          <Skeleton variant="circular" className="h-11 w-11 shrink-0" />
          <div className="flex-1 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
              <Skeleton className="h-3.5 w-28" />
            </div>
            <Skeleton className="h-4 w-full max-w-2xl" />
            <div className="flex gap-3 pt-1">
              <Skeleton className="h-5 w-24 rounded-md" />
              <Skeleton className="h-5 w-28 rounded-md" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function matchesSearch(item: SolicitorEnquiryListItem, term: string): boolean {
  const q = term.trim().toLowerCase();
  if (!q) return true;
  return (
    item.client_name.toLowerCase().includes(q) ||
    item.practice_area.toLowerCase().includes(q) ||
    item.message_excerpt.toLowerCase().includes(q) ||
    item.status_badge.toLowerCase().includes(q)
  );
}

export function EnquiriesListPage() {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const status = parseStatusParam(searchParams.get('status'));
  const page = parsePageParam(searchParams.get('page'));

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 250);

  const updateParams = (nextStatus: EnquiryFilterStatus, nextPage: number) => {
    const params = new URLSearchParams();
    if (nextStatus !== 'all') params.set('status', nextStatus);
    if (nextPage > 1) params.set('page', String(nextPage));
    setSearchParams(params, { replace: true });
  };

  const query = useSolicitorEnquiries({
    status,
    page,
    search: debouncedSearch || undefined,
  });

  const counts = query.data?.counts ?? { all: 0, new: 0, contacted: 0, closed: 0 };
  const meta = query.data?.meta ?? { current_page: 1, last_page: 1, total: 0 };

  const visibleItems = useMemo(() => {
    const items = query.data?.data ?? [];
    if (!debouncedSearch.trim()) return items;
    return items.filter((item) => matchesSearch(item, debouncedSearch));
  }, [query.data?.data, debouncedSearch]);

  const handleStatusChange = (nextStatus: EnquiryFilterStatus) => {
    updateParams(nextStatus, 1);
  };

  const handlePageChange = (nextPage: number) => {
    updateParams(status, nextPage);
  };

  return (
    <PortalPage
      title="Enquiries"
      description="Review incoming client enquiries, respond directly by email or phone, and track outcomes."
    >
      {/* Filter tabs + Search toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter enquiries by status"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-card"
        >
          {ENQUIRY_FILTER_TABS.map((tab) => {
            const active = tab.value === status;
            const count = counts[tab.value] ?? 0;

            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleStatusChange(tab.value)}
                className={clsx(
                  'inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-all',
                  active
                    ? 'bg-legalBlue text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={clsx(
                    'inline-flex min-w-[1.35rem] items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-bold tabular-nums',
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-600'
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="w-full lg:w-80">
          <Input
            aria-label="Search enquiries"
            type="search"
            placeholder="Search client, area or message..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              if (page !== 1) updateParams(status, 1);
            }}
            leftIcon={<Search className="h-4 w-4" />}
            rightIcon={
              search ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch('')}
                  className="rounded p-0.5 text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : undefined
            }
          />
        </div>
      </div>

      {/* Main Content */}
      {query.isLoading ? (
        <EnquiryListSkeleton />
      ) : query.isError ? (
        <div
          role="alert"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50/70 p-5 text-red-900"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold">Unable to load enquiries</h2>
              <p className="mt-0.5 text-sm text-red-700">{apiErrorMessage(query.error)}</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => query.refetch()}
            leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
          >
            Try again
          </Button>
        </div>
      ) : visibleItems.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-card">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <Inbox className="h-6 w-6" />
          </div>
          <h2 className="text-base font-semibold text-slate-900">
            {debouncedSearch.trim()
              ? 'No enquiries match your search'
              : status === 'all'
              ? 'No enquiries yet'
              : `No ${status} enquiries`}
          </h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
            {debouncedSearch.trim()
              ? 'Try searching for a different client name, practice area, or keyword.'
              : 'When prospective clients submit enquiries from your LegalMate profile, they will appear here.'}
          </p>
          {(status !== 'all' || search) && (
            <div className="mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearch('');
                  updateParams('all', 1);
                }}
              >
                Show all enquiries
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div
            className={clsx(
              'overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-card divide-y divide-slate-100 transition-opacity',
              query.isFetching && 'opacity-70'
            )}
          >
            {visibleItems.map((item) => (
              <Link
                key={item.id}
                to={encodeURIComponent(String(item.id))}
                state={{ fromSearch: location.search }}
                className="group flex items-start gap-4 p-5 transition-colors hover:bg-slate-50/80 focus:outline-none focus-visible:bg-slate-50"
              >
                <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 border border-brand-100 text-sm font-bold text-legalBlue">
                  {getInitials(item.client_name)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-base font-semibold text-slate-900 group-hover:text-legalBlue transition-colors">
                        {item.client_name || 'Client enquiry'}
                      </h2>
                      <EnquiryStatusBadge label={item.status_badge} />
                    </div>

                    {item.received_at && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        {formatEnquiryDate(item.received_at)}
                      </span>
                    )}
                  </div>

                  {item.message_excerpt && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-2">
                      {item.message_excerpt}
                    </p>
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    {item.practice_area && (
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                        <Briefcase className="h-3.5 w-3.5 text-slate-500" />
                        {item.practice_area}
                      </span>
                    )}
                    {item.preferred_contact_method && (
                      <ContactMethodBadge method={item.preferred_contact_method} />
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1 self-center text-xs font-semibold text-slate-400 group-hover:text-legalBlue transition-colors">
                  <span className="hidden md:inline">View</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-1">
            <p className="text-xs text-slate-500">
              Showing {visibleItems.length} of {meta.total}{' '}
              {meta.total === 1 ? 'enquiry' : 'enquiries'}
            </p>
            <Pagination
              currentPage={meta.current_page || page}
              totalPages={meta.last_page || 1}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      )}
    </PortalPage>
  );
}
