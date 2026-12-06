import { Link } from 'react-router-dom';
import { Pencil, ListChecks } from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { formatDateTimeUk } from '@/utils/formatters';
import { PortalPage, QueryState, panel } from '../../layout/PortalPage';
import { usePortalData } from '../../services/usePortalData';
import { object, nested, text } from '../../services/portalData';

function dashboard(data: unknown) {
  const root = object(data);
  const d = object(root.dashboard ?? root);
  const banner = nested(d.listing_banner ?? d.banner);
  const completion = nested(d.profile_completion);
  const listing = nested(d.public_listing_preview ?? d.listing_preview);
  const stats = nested(d.listing_activity ?? d.activity);
  const missing = d.missing_information ?? d.missing_fields ?? completion.missing_fields;
  const lastUpdate = nested(d.last_updated);
  return {
    title: text(d.welcome_message, nested(d.welcome).title, d.welcome),
    status: text(nested(d.listing_status).label, d.listing_status, d.application_status),
    live: d.is_published === true || banner.is_live === true || d.is_live === true,
    banner: text(banner.title),
    message: text(banner.message, banner.description),
    percent: text(
      completion.percentage,
      completion.percent,
      d.profile_completion_percentage,
      d.profile_completion
    ),
    updated: text(lastUpdate.date, lastUpdate.timestamp, d.last_updated, d.updated_at),
    missing: Array.isArray(missing)
      ? missing
          .map((item) => ({
            label: text(nested(item).label, nested(item).title, item),
            done: nested(item).completed === true || nested(item).is_complete === true,
          }))
          .filter((x) => x.label)
      : undefined,
    name: text(listing.full_name, listing.name, listing.solicitor_name),
    firm: text(listing.firm_name),
    city: text(listing.city, listing.location),
    bio: text(listing.bio, listing.introduction),
    views: text(stats.profile_views),
    enquiries: text(stats.enquiries, stats.total_enquiries),
    adds: text(stats.compare_adds),
  };
}

export function OverviewPage() {
  const user = useAuthStore((s) => s.user);
  const query = usePortalData('dashboard', dashboard);
  return (
    <PortalPage
      title={query.data?.title || `Welcome back, ${user?.name.split(' ')[0] || 'Solicitor'}`}
      description="An overview of your LegalMate listing."
      action={
        <Link to="../profile" className="rounded-lg bg-legalBlue text-white px-4 py-2 font-semibold">
          <Pencil size={15} className="inline mr-2" />
          Edit profile
        </Link>
      }
    >
      <QueryState query={query}>
        {(d) => (
          <>
            {(d.banner || d.live) && (
              <div className={`${panel} flex items-center justify-between bg-emerald-50`}>
                <div>
                  <strong>{d.banner || 'Your listing is live'}</strong>
                  <p>{d.message}</p>
                </div>
                {d.live && (
                  <Link to={`/solicitors/${user?.id}`} className="underline">
                    View public profile
                  </Link>
                )}
              </div>
            )}
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                ['Listing status', d.status],
                ['Profile completion', d.percent && `${d.percent.replace(/%$/, '')}%`],
                ['Last updated', d.updated && formatDateTimeUk(d.updated)],
              ].map(([label, value]) => (
                <div key={label} className={panel}>
                  <p className="text-sm text-slate-500">{label}</p>
                  <strong className="block mt-2 capitalize">{value || 'Not provided'}</strong>
                  {label === 'Profile completion' && d.percent && (
                    <progress
                      aria-label={label}
                      max={100}
                      value={parseFloat(d.percent)}
                      className="mt-3 w-full accent-legalBlue"
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="grid lg:grid-cols-[1.6fr_1fr] gap-5">
              <div className={panel}>
                <h2 className="font-semibold mb-2">Profile checklist</h2>
                {d.missing?.length ? (
                  <ul className="mb-4 space-y-2">
                    {d.missing.map((x) => (
                      <li key={x.label} className={x.done ? 'text-slate-500 line-through' : ''}>
                        {x.label}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mb-4 text-slate-500">No checklist items supplied.</p>
                )}
                <Link to="/solicitor/onboarding" className="text-legalBlue font-semibold">
                  <ListChecks size={18} className="inline mr-1" />
                  Review profile setup
                </Link>
              </div>
              <div className={panel}>
                <p className="text-sm text-slate-500 border-b pb-3">Listing preview</p>
                <h2 className="mt-3 font-semibold">{d.name || user?.name}</h2>
                <p>{d.firm || user?.firmName}</p>
                <p>{d.city}</p>
                <p className="mt-3 text-sm">{d.bio}</p>
              </div>
            </div>
            <div className={panel}>
              <h2 className="font-semibold">Listing activity</h2>
              <dl className="mt-4 grid grid-cols-3 gap-2">
                {[
                  ['Profile views', d.views],
                  ['Enquiries', d.enquiries],
                  ['Compare adds', d.adds],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dd className="text-xl font-bold">{value || '—'}</dd>
                    <dt className="text-sm text-slate-500">{label}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </>
        )}
      </QueryState>
    </PortalPage>
  );
}
