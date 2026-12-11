import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Eye, EyeOff, Info, MapPin, RefreshCw } from 'lucide-react';
import { Badge, type BadgeProps } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { RatingStars } from '@/components/ui/RatingStars';
import { useAuthStore } from '@/stores/useAuthStore';
import { formatDateTimeUk } from '@/utils/formatters';
import { ActionError, PortalPage, QueryState, panel } from '../../layout/PortalPage';
import { mergeReviewsRefresh, reviewsSummary, type ReviewSummary } from '../../services/portalData';
import { solicitorPost } from '../../services/solicitorApi';
import { usePortalData } from '../../services/usePortalData';

const SYNC_STATUS_MAP: Record<string, { label: string; variant: BadgeProps['variant'] }> = {
  synced: { label: 'Synced', variant: 'success' },
  active: { label: 'Synced', variant: 'success' },
  no_rating: { label: 'No rating', variant: 'warning' },
  pending: { label: 'Pending sync', variant: 'warning' },
  error: { label: 'Sync error', variant: 'danger' },
  failed: { label: 'Sync failed', variant: 'danger' },
};

function syncStatusMeta(status: string): { label: string; variant: BadgeProps['variant'] } {
  const key = status.trim().toLowerCase();
  if (SYNC_STATUS_MAP[key]) return SYNC_STATUS_MAP[key];
  const label = key ? key.replaceAll('_', ' ') : 'Unknown';
  return { label: label[0].toUpperCase() + label.slice(1), variant: 'slate' };
}

function formatRefreshedValue(value: string) {
  if (!value) return 'Never';
  return Number.isFinite(Date.parse(value)) ? formatDateTimeUk(value) : value;
}

export function ReviewsSettingsPage() {
  const userId = useAuthStore((s) => s.user?.id);
  const queryClient = useQueryClient();
  const query = usePortalData('reviews', reviewsSummary);

  const refresh = useMutation({
    mutationFn: () => solicitorPost('reviews/refresh'),
    onSuccess: (refreshed) => {
      const current = queryClient.getQueryData<ReviewSummary>(['solicitor', userId, 'reviews', undefined]);
      if (current) {
        const merged = mergeReviewsRefresh(current, refreshed);
        queryClient.setQueryData(['solicitor', userId, 'reviews', undefined], merged);
        if (merged.placeId || (merged.count ?? 0) > 0) {
          void queryClient.invalidateQueries({ queryKey: ['solicitor', userId, 'reviews'] });
        }
      } else {
        void queryClient.invalidateQueries({ queryKey: ['solicitor', userId, 'reviews'] });
      }
      void queryClient.invalidateQueries({ queryKey: ['solicitor', userId, 'dashboard'] });
    },
  });

  return (
    <PortalPage title="Reviews" description="How your Google rating appears on your listing.">
      <QueryState query={query}>
        {(r) => {
          const syncMeta = syncStatusMeta(r.status);
          const refreshedText = formatRefreshedValue(r.lastRefreshed);

          return (
            <div className="space-y-5">
              <section className={panel}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-semibold">Google Business Profile</h2>
                      {r.status && (
                        <Badge variant={syncMeta.variant} size="sm">
                          {syncMeta.label}
                        </Badge>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-slate-500">Last refreshed: {refreshedText}</p>
                  </div>
                  <Button
                    variant="outline"
                    isLoading={refresh.isPending}
                    onClick={() => refresh.mutate()}
                    leftIcon={<RefreshCw size={15} />}
                  >
                    Refresh reviews
                  </Button>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-4">
                    <p className="text-xs font-medium text-slate-500">Google rating</p>
                    <div className="mt-2">
                      {r.rating !== null ? (
                        <RatingStars rating={r.rating} reviewCount={r.count ?? undefined} />
                      ) : (
                        <p className="text-sm font-medium text-slate-700">No rating available</p>
                      )}
                    </div>
                    {r.count === 0 && (
                      <p className="mt-1 text-xs text-slate-500">No Google reviews synced yet</p>
                    )}
                  </div>

                  <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-4">
                    <p className="text-xs font-medium text-slate-500">Listing visibility</p>
                    <div className="mt-2 flex items-center gap-2 text-sm font-medium">
                      {r.showRating ? (
                        <>
                          <Eye size={16} className="text-emerald-600" />
                          <span>Shown on public listing</span>
                        </>
                      ) : (
                        <>
                          <EyeOff size={16} className="text-slate-400" />
                          <span className="text-slate-600">Hidden from public listing</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-4">
                    <p className="text-xs font-medium text-slate-500">Google Place ID</p>
                    <div className="mt-2 flex items-center gap-2 text-sm font-medium">
                      <MapPin size={16} className={r.placeId ? 'text-legalBlue' : 'text-slate-400'} />
                      <span className={r.placeId ? 'truncate text-slate-900' : 'text-slate-500'}>
                        {r.placeId || 'Not connected'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4">
                  <Info size={18} className="mt-0.5 shrink-0 text-blue-700" />
                  <div>
                    <strong>Reviews are managed by Google</strong>
                    <p className="mt-1 text-sm text-slate-700">
                      LegalMate displays your Google rating. Individual Google reviews cannot be edited or
                      removed here.
                    </p>
                  </div>
                </div>

                <ActionError error={refresh.error} />
                {refresh.isSuccess && (
                  <p role="status" className="mt-3 text-sm font-medium text-emerald-700">
                    Google reviews successfully refreshed.
                  </p>
                )}
              </section>

              <section className={panel}>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="font-semibold">Recent Google reviews</h2>
                  <Badge variant="slate" size="sm">
                    {r.items.length} {r.items.length === 1 ? 'review' : 'reviews'}
                  </Badge>
                </div>
                {r.items.length > 0 ? (
                  <div className="divide-y divide-slate-100">
                    {r.items.map((item) => (
                      <article key={item.id} className="py-3.5 first:pt-1 last:pb-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <strong className="text-sm text-slate-900">{item.name}</strong>
                          {item.date && <span className="text-xs text-slate-500">{item.date}</span>}
                        </div>
                        {item.rating !== null && (
                          <RatingStars rating={item.rating} showScore={false} size="sm" className="mt-1" />
                        )}
                        {item.body && <p className="mt-2 text-sm text-slate-700">{item.body}</p>}
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">No individual Google reviews to display yet.</p>
                )}
              </section>
            </div>
          );
        }}
      </QueryState>
    </PortalPage>
  );
}
