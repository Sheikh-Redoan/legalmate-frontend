import { RefreshCw, Info } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { RatingStars } from '@/components/ui/RatingStars';
import { formatDateTimeUk } from '@/utils/formatters';
import { ActionError, PortalPage, QueryState, panel } from '../../layout/PortalPage';
import { usePortalAction, usePortalData } from '../../services/usePortalData';
import { nested, object, text } from '../../services/portalData';

function reviews(value: unknown) {
  const root = object(value);
  const d = object(root.google_business_profile ?? root.summary ?? root);
  return {
    rating: text(d.google_rating, d.average_rating, d.rating),
    count: text(d.google_reviews_count, d.review_count, d.total_reviews),
    last: text(d.google_last_synced_at, d.last_synced_at, d.last_refreshed_at),
    status: text(d.google_sync_status, d.sync_status),
    items: Array.isArray(root.reviews)
      ? root.reviews.map((x) => {
          const r = nested(x);
          return {
            name: text(r.author_name, r.author),
            body: text(r.text, r.comment),
            rating: text(r.rating),
          };
        })
      : [],
  };
}
export function ReviewsSettingsPage() {
  const query = usePortalData('reviews', reviews);
  const action = usePortalAction();
  return (
    <PortalPage title="Reviews" description="How your Google rating appears on your listing.">
      <QueryState query={query}>
        {(r) => (
          <section className={panel}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-semibold">Google Business Profile</h2>
                <p className="text-sm text-slate-500">
                  {r.last ? `Last refreshed ${formatDateTimeUk(r.last)}` : r.status.replaceAll('_', ' ')}
                </p>
              </div>
              {r.rating && Number.isFinite(Number(r.rating)) ? (
                <RatingStars
                  rating={Number(r.rating)}
                  reviewCount={r.count ? Number(r.count) : undefined}
                />
              ) : (
                <p>No rating available</p>
              )}
              <Button
                variant="outline"
                isLoading={action.isPending}
                onClick={() => action.mutate({ path: 'reviews/refresh' })}
                leftIcon={<RefreshCw size={15} />}
              >
                Refresh reviews
              </Button>
            </div>
            <div className="mt-5 flex gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4">
              <Info size={18} />
              <div>
                <strong>Reviews are managed by Google</strong>
                <p className="text-sm mt-1">
                  LegalMate displays your Google rating. Individual Google reviews cannot be edited or
                  removed here.
                </p>
              </div>
            </div>
            {r.items.map((item, i) => (
              <article key={i} className="border-t mt-4 pt-3">
                <strong>{item.name}</strong>
                {item.rating && ` · ${item.rating}/5`}
                <p>{item.body}</p>
              </article>
            ))}
            <ActionError error={action.error} />
            {action.isSuccess && <p role="status">Review refresh requested.</p>}
          </section>
        )}
      </QueryState>
    </PortalPage>
  );
}
