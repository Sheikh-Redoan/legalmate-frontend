import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Circle,
  ExternalLink,
  Eye,
  ListChecks,
  Mail,
  MapPin,
  Pencil,
  PoundSterling,
  Scale,
} from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Badge, type BadgeProps } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useAuthStore } from '@/stores/useAuthStore';
import { formatDateTimeUk } from '@/utils/formatters';
import { PortalPage, QueryState, panel } from '../../layout/PortalPage';
import { dashboardSummary } from '../../services/portalData';
import { usePortalData } from '../../services/usePortalData';

type DashboardData = ReturnType<typeof dashboardSummary>;

function statusBadgeVariant(status: string, isLive: boolean): BadgeProps['variant'] {
  if (isLive) return 'success';
  const normalized = status.toLowerCase();
  if (normalized.includes('live') || normalized.includes('active') || normalized.includes('approved'))
    return 'success';
  if (normalized.includes('pending') || normalized.includes('review')) return 'warning';
  if (normalized.includes('suspend') || normalized.includes('reject')) return 'danger';
  return 'slate';
}

function StatusBanner({ data, fallbackId }: { data: DashboardData; fallbackId?: string }) {
  if (data.isLive || data.banner) {
    const profilePath = data.preview.profileUrl || (fallbackId ? `/solicitors/${fallbackId}` : '');
    return (
      <div className={`${panel} flex flex-wrap items-center justify-between gap-3 border-emerald-200 bg-emerald-50`}>
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={20} />
          <div>
            <strong className="text-emerald-950">{data.banner || 'Your listing is live'}</strong>
            <p className="text-sm text-emerald-800">
              {data.message || 'Clients can find and contact you in the LegalMate directory.'}
            </p>
          </div>
        </div>
        {data.isLive && profilePath && (
          <Link to={profilePath} className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 underline">
            View public profile
            <ExternalLink size={14} />
          </Link>
        )}
      </div>
    );
  }

  if (!data.status) return null;

  const isSuspended = /suspend|reject/i.test(data.status);
  const tone = isSuspended ? 'border-red-200 bg-red-50 text-red-900' : 'border-amber-200 bg-amber-50 text-amber-900';

  return (
    <div className={`${panel} flex flex-wrap items-center justify-between gap-3 ${tone}`}>
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 shrink-0" size={20} />
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <strong>Listing status: {data.status}</strong>
            {data.visibility && (
              <Badge variant="slate" size="sm" className="capitalize">
                {data.visibility}
              </Badge>
            )}
          </div>
          <p className="mt-0.5 text-sm opacity-90">
            {isSuspended
              ? 'Your listing is not currently live. Review your profile details or contact support.'
              : 'Your listing is not live yet. You can continue updating your profile details below.'}
          </p>
        </div>
      </div>
    </div>
  );
}

function ChecklistCard({ items }: { items: DashboardData['checklist'] }) {
  const completedCount = items.filter((item) => item.done).length;
  return (
    <div className={panel}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">Profile checklist</h2>
        {items.length > 0 && (
          <Badge variant={completedCount === items.length ? 'success' : 'slate'} size="sm">
            {completedCount} of {items.length} complete
          </Badge>
        )}
      </div>
      {items.length ? (
        <ul className="mb-4 divide-y divide-slate-100 rounded-lg border border-slate-100">
          {items.map((item) => (
            <li key={item.key}>
              <Link
                to={item.to}
                className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm transition-colors hover:bg-slate-50"
              >
                <span className="flex items-center gap-2.5">
                  {item.done ? (
                    <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />
                  ) : (
                    <Circle size={17} className="shrink-0 text-amber-500" />
                  )}
                  <span className={item.done ? 'text-slate-600' : 'font-medium text-slate-900'}>
                    {item.label}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                  {item.done ? 'Done' : 'Complete'}
                  <ChevronRight size={14} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mb-4 text-sm text-slate-500">No checklist items supplied.</p>
      )}
      <Link to="/solicitor/onboarding" className="inline-flex items-center gap-1.5 text-sm font-semibold text-legalBlue">
        <ListChecks size={17} />
        Review profile setup
      </Link>
    </div>
  );
}

function ListingPreviewCard({
  preview,
  isLive,
  fallbackName,
  fallbackFirm,
}: {
  preview: DashboardData['preview'];
  isLive: boolean;
  fallbackName?: string;
  fallbackFirm?: string;
}) {
  const displayName = preview.name || fallbackName || 'Solicitor';
  const displayFirm = preview.firm || fallbackFirm;
  return (
    <div className={panel}>
      <div className="flex items-center justify-between gap-2 border-b pb-3">
        <p className="text-sm font-medium text-slate-500">Public listing preview</p>
        {preview.profileUrl && (
          <Link
            to={preview.profileUrl}
            className="inline-flex items-center gap-1 text-xs font-semibold text-legalBlue hover:underline"
          >
            {isLive ? 'View public profile' : 'Preview profile'}
            <ExternalLink size={12} />
          </Link>
        )}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <Avatar src={preview.avatar || undefined} name={displayName} size="lg" />
        <div className="min-w-0">
          <h2 className="truncate font-semibold text-slate-900">{displayName}</h2>
          {displayFirm && <p className="truncate text-sm text-slate-600">{displayFirm}</p>}
        </div>
      </div>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex items-center gap-2 text-slate-600">
          <Briefcase size={15} className="shrink-0 text-slate-400" />
          <dd className={preview.practiceArea ? '' : 'text-slate-400'}>
            {preview.practiceArea || 'Practice area not added'}
          </dd>
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <MapPin size={15} className="shrink-0 text-slate-400" />
          <dd className={preview.location ? '' : 'text-slate-400'}>
            {preview.location || 'Location not added'}
          </dd>
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <PoundSterling size={15} className="shrink-0 text-slate-400" />
          <dd className={preview.feeHighlight ? '' : 'text-slate-400'}>
            {preview.feeHighlight || 'Fee highlight not added'}
          </dd>
        </div>
      </dl>
      <p className={`mt-4 border-t pt-3 text-sm ${preview.bio ? 'text-slate-700' : 'text-slate-400'}`}>
        {preview.bio || 'Professional introduction not added yet.'}
      </p>
    </div>
  );
}

export function OverviewPage() {
  const user = useAuthStore((s) => s.user);
  const query = usePortalData('dashboard', dashboardSummary);
  const d = query.data;
  const greetingName = d?.firstName || user?.name.split(' ')[0] || 'Solicitor';

  return (
    <PortalPage
      title={d?.title || `Welcome back, ${greetingName}`}
      description="An overview of your LegalMate listing."
      action={
        <Link to="../profile" className="rounded-lg bg-legalBlue px-4 py-2 font-semibold text-white">
          <Pencil size={15} className="mr-2 inline" />
          Edit profile
        </Link>
      }
    >
      <QueryState query={query}>
        {(data) => {
          const completedCount = data.checklist.filter((item) => item.done).length;
          const completionColor =
            data.percent !== null && data.percent >= 80
              ? 'success'
              : data.percent !== null && data.percent >= 50
                ? 'brand'
                : 'amber';

          return (
            <>
              <StatusBanner data={data} fallbackId={user?.id} />
              <div className="grid gap-4 sm:grid-cols-3">
                <div className={panel}>
                  <p className="text-sm text-slate-500">Listing status</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <Badge variant={statusBadgeVariant(data.status, data.isLive)}>
                      {data.status || (data.isLive ? 'Live' : 'Not provided')}
                    </Badge>
                    {data.visibility && (
                      <span className="text-xs capitalize text-slate-500">
                        {data.visibility}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    {data.isLive ? 'Visible in public search' : 'Not yet live in search'}
                  </p>
                </div>

                <div className={panel}>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm text-slate-500">Profile completion</p>
                    <strong className="text-lg">
                      {data.percent !== null ? `${data.percent}%` : 'Not provided'}
                    </strong>
                  </div>
                  {data.percent !== null && (
                    <ProgressBar
                      value={data.percent}
                      color={completionColor}
                      className="mt-3"
                    />
                  )}
                  {data.checklist.length > 0 && (
                    <p className="mt-2 text-xs text-slate-500">
                      {completedCount} of {data.checklist.length} sections complete
                    </p>
                  )}
                </div>

                <div className={panel}>
                  <p className="text-sm text-slate-500">Last updated</p>
                  <strong className="mt-2 block">
                    {data.updated ? formatDateTimeUk(data.updated) : 'Not provided'}
                  </strong>
                </div>
              </div>

              <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
                <ChecklistCard items={data.checklist} />
                <ListingPreviewCard
                  preview={data.preview}
                  isLive={data.isLive}
                  fallbackName={data.name || user?.name}
                  fallbackFirm={user?.firmName}
                />
              </div>

              <div className={panel}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-semibold">Listing activity</h2>
                  <Link to="../enquiries" className="text-sm font-semibold text-legalBlue hover:underline">
                    View enquiries
                  </Link>
                </div>
                <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                  {[
                    { label: 'Profile views', value: data.activity.views, Icon: Eye },
                    { label: 'Enquiries', value: data.activity.enquiries, Icon: Mail },
                    { label: 'Compare adds', value: data.activity.compareAdds, Icon: Scale },
                  ].map(({ label, value, Icon }) => (
                    <div key={label} className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/70 p-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white border border-slate-200 text-legalBlue">
                        <Icon size={18} />
                      </span>
                      <div>
                        <dd className="text-xl font-bold">
                          {value !== null ? value.toLocaleString() : '—'}
                        </dd>
                        <dt className="text-sm text-slate-500">{label}</dt>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>
            </>
          );
        }}
      </QueryState>
    </PortalPage>
  );
}
