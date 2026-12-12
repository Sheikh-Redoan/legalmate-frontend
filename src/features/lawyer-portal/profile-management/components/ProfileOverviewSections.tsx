import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  FileCheck2,
  FileWarning,
  Globe,
  Mail,
  MapPin,
  Pencil,
  Phone,
  PoundSterling,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
} from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Badge, type BadgeProps } from '@/components/ui/Badge';
import { RatingStars } from '@/components/ui/RatingStars';
import { formatCurrency, formatDateTimeUk } from '@/utils/formatters';
import type { ProfileOverview } from '../../onboarding/editors/editorData';

const EMPTY = <span className="text-slate-400">Not provided</span>;

function formatLabel(value: string, fallback = 'Not set'): string {
  if (!value.trim()) return fallback;
  const clean = value.trim().replaceAll('_', ' ');
  return clean[0].toUpperCase() + clean.slice(1);
}

function formatDateOr(value: string, fallback = 'Not provided'): string {
  if (!value) return fallback;
  return Number.isFinite(Date.parse(value)) ? formatDateTimeUk(value) : value;
}

function formatMoneyOr(value: string): ReactNode {
  if (!value.trim()) return EMPTY;
  const n = Number(value);
  return Number.isFinite(n) ? formatCurrency(n) : value;
}

function safeHref(raw: string, allowImplicitHttps = false): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (!allowImplicitHttps && !/^https?:\/\//i.test(trimmed)) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(candidate);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
}

function statusVariant(value: string): BadgeProps['variant'] {
  const k = value.trim().toLowerCase();
  if (['approved', 'active', 'live', 'published', 'synced', 'verified'].includes(k)) return 'success';
  if (['pending', 'review', 'no_rating', 'draft'].includes(k)) return 'warning';
  if (['rejected', 'suspended', 'error', 'failed', 'hidden', 'unpublished'].includes(k)) return 'danger';
  if (['normal'].includes(k)) return 'brand';
  return 'slate';
}

function SectionCard({
  icon: Icon,
  title,
  subtitle,
  actionTo,
  actionLabel,
  children,
  className = '',
}: {
  icon: typeof UserCheck;
  title: string;
  subtitle?: string;
  actionTo?: string;
  actionLabel?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`flex flex-col rounded-xl border border-slate-200/90 bg-white p-5 shadow-card ${className}`}
    >
      <header className="mb-4 flex items-start justify-between gap-3 border-b border-slate-100 pb-3.5">
        <div className="flex items-start gap-2.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-legalBlue">
            <Icon size={17} />
          </span>
          <div>
            <h2 className="text-base font-semibold text-slate-900">{title}</h2>
            {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
          </div>
        </div>
        {actionTo && actionLabel && (
          <Link
            to={actionTo}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-legalBlue transition-colors hover:border-brand-200 hover:bg-brand-50"
          >
            <Pencil size={12} />
            {actionLabel}
          </Link>
        )}
      </header>
      <div className="flex-1">{children}</div>
    </section>
  );
}

function DetailGrid({ items }: { items: Array<{ label: string; value: ReactNode }> }) {
  return (
    <dl className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
      {items.map(({ label, value }) => (
        <div key={label} className="min-w-0">
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</dt>
          <dd className="mt-0.5 break-words text-sm font-medium text-slate-800">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProfileHeroCard({ data }: { data: ProfileOverview }) {
  const stats = [
    { label: 'Profile views', value: data.profile_views.toLocaleString(), icon: Eye },
    { label: 'Compare adds', value: data.compare_adds.toLocaleString(), icon: Scale },
    {
      label: 'Onboarding step',
      value: data.onboarding_step !== null ? `Step ${data.onboarding_step}` : '—',
      icon: Sparkles,
    },
    {
      label: 'Google rating',
      value:
        data.google_rating !== null
          ? `${data.google_rating.toFixed(1)} (${data.google_reviews_count})`
          : `${data.google_reviews_count} reviews`,
      icon: Star,
    },
  ];

  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-900 via-[#0b1b5a] to-brand-800 p-5 text-white shadow-md sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-brand-400/15 blur-2xl"
      />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <Avatar
            src={data.avatar || undefined}
            name={data.name || 'Solicitor'}
            size="xl"
            className="border-2 border-white/25 bg-white/10 text-white"
          />
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="truncate text-xl font-bold tracking-tight sm:text-2xl">
                {data.name || 'Solicitor Profile'}
              </h2>
              {data.id && (
                <span className="rounded-md border border-white/20 bg-white/10 px-2 py-0.5 text-xs font-medium text-brand-100">
                  ID #{data.id}
                </span>
              )}
              {data.role && (
                <span className="rounded-md border border-white/20 bg-white/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-brand-100">
                  {data.role}
                </span>
              )}
            </div>

            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-brand-100">
              {data.job_title && <span>{data.job_title}</span>}
              {data.firm_name && (
                <span className="inline-flex items-center gap-1.5 font-medium text-white">
                  <Building2 size={14} className="text-brand-200" />
                  {data.firm_name}
                </span>
              )}
              {data.sra_number && (
                <span className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 text-xs text-white">
                  <ShieldCheck size={13} className="text-emerald-300" />
                  {data.sra_number}
                </span>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <Badge variant={data.is_verified ? 'success' : 'warning'} size="sm">
                {data.is_verified ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                {data.is_verified ? 'Verified' : 'Unverified'}
              </Badge>
              <Badge variant={data.is_published ? 'success' : 'slate'} size="sm">
                {data.is_published ? 'Published' : 'Not published'}
              </Badge>
              {data.application_status && (
                <Badge variant={statusVariant(data.application_status)} size="sm">
                  Application: {formatLabel(data.application_status)}
                </Badge>
              )}
              {data.listing_status && (
                <Badge variant={statusVariant(data.listing_status)} size="sm">
                  Listing: {formatLabel(data.listing_status)}
                </Badge>
              )}
              {data.listing_visibility && (
                <Badge variant={statusVariant(data.listing_visibility)} size="sm">
                  Visibility: {formatLabel(data.listing_visibility)}
                </Badge>
              )}
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ label, value, icon: StatIcon }) => (
            <div
              key={label}
              className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 backdrop-blur-sm"
            >
              <dt className="flex items-center gap-1.5 text-[11px] font-medium text-brand-100">
                <StatIcon size={12} className="shrink-0 text-brand-200" />
                {label}
              </dt>
              <dd className="mt-1 text-base font-bold text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ProfileExtendedSections({ data }: { data: ProfileOverview }) {
  const websiteHref = safeHref(data.website, true);
  const documents = [
    { label: 'ID document', path: data.id_document_path },
    { label: 'Practising certificate', path: data.practising_certificate_path },
    { label: 'Insurance certificate', path: data.insurance_certificate_path },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Complete profile snapshot</h2>
          <p className="text-xs text-slate-500">
            All account, firm, listing, fee, review, and compliance details returned for your profile.
          </p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <SectionCard
          icon={UserCheck}
          title="Identity & Regulatory Details"
          subtitle="Account identity, credentials, and bio overview"
        >
          <DetailGrid
            items={[
              { label: 'Profile ID', value: data.id || EMPTY },
              { label: 'Role', value: data.role ? formatLabel(data.role) : EMPTY },
              { label: 'First name', value: data.first_name || EMPTY },
              { label: 'Last name', value: data.last_name || EMPTY },
              { label: 'Individual SRA number', value: data.sra_number || EMPTY },
              { label: 'Firm SRA number', value: data.firm_sra_number || EMPTY },
              {
                label: 'Experience',
                value:
                  data.experience_years !== null
                    ? `${data.experience_years} ${data.experience_years === 1 ? 'year' : 'years'}`
                    : EMPTY,
              },
              { label: 'Languages', value: data.languages || EMPTY },
            ]}
          />
          <div className="mt-4 rounded-lg border border-slate-100 bg-slate-50/70 p-3">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Professional bio
            </p>
            <p className="mt-1 whitespace-pre-line text-sm text-slate-700">
              {data.bio || <span className="text-slate-400">No professional bio added yet.</span>}
            </p>
          </div>
        </SectionCard>

        <SectionCard
          icon={MapPin}
          title="Contact & Office Location"
          subtitle="Private account contact and public office details"
          actionTo="/solicitor/portal/location"
          actionLabel="Edit location"
        >
          <DetailGrid
            items={[
              {
                label: 'Account email',
                value: data.email ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Mail size={13} className="shrink-0 text-slate-400" />
                    {data.email}
                  </span>
                ) : (
                  EMPTY
                ),
              },
              {
                label: 'Public email',
                value: data.public_email ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Mail size={13} className="shrink-0 text-slate-400" />
                    {data.public_email}
                  </span>
                ) : (
                  EMPTY
                ),
              },
              {
                label: 'Phone',
                value: data.phone ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Phone size={13} className="shrink-0 text-slate-400" />
                    {data.phone}
                  </span>
                ) : (
                  EMPTY
                ),
              },
              {
                label: 'Website',
                value: websiteHref ? (
                  <a
                    href={websiteHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-legalBlue hover:underline"
                  >
                    <Globe size={13} className="shrink-0" />
                    <span className="truncate">{data.website}</span>
                    <ExternalLink size={12} className="shrink-0" />
                  </a>
                ) : (
                  data.website || EMPTY
                ),
              },
              { label: 'Office address', value: data.office_address || EMPTY },
              { label: 'Address line 2', value: data.address_line2 || EMPTY },
              { label: 'City', value: data.city || EMPTY },
              { label: 'Postcode', value: data.postcode || EMPTY },
              { label: 'Country', value: data.country || EMPTY },
              { label: 'Service area', value: data.service_area || EMPTY },
            ]}
          />
        </SectionCard>

        <SectionCard
          icon={Briefcase}
          title="Practice Areas & Specialisms"
          subtitle="Areas of law and specialisms attached to your profile"
          actionTo="/solicitor/portal/services"
          actionLabel="Edit services"
        >
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Practice areas ({data.practice_areas.length})
              </p>
              {data.practice_areas.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {data.practice_areas.map((area) => (
                    <Badge key={area} variant="brand" size="sm">
                      {area}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="mt-1.5 text-sm text-slate-400">No practice areas selected yet.</p>
              )}
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Specialisms ({data.specialisms.length})
              </p>
              {data.specialisms.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {data.specialisms.map((item) => (
                    <Badge key={item} variant="slate" size="sm">
                      {item}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="mt-1.5 text-sm text-slate-400">No specialisms added yet.</p>
              )}
            </div>
          </div>
        </SectionCard>

        <SectionCard
          icon={PoundSterling}
          title="Fees & Consultation"
          subtitle="Headline rates, consultation policy, and fee schedule"
          actionTo="/solicitor/portal/fees"
          actionLabel="Manage fees"
        >
          <DetailGrid
            items={[
              { label: 'Hourly rate', value: formatMoneyOr(data.hourly_rate) },
              { label: 'Consultation fee', value: formatMoneyOr(data.consultation_fee) },
              {
                label: 'Free consultation',
                value: (
                  <Badge variant={data.offers_free_consultation ? 'success' : 'slate'} size="sm">
                    {data.offers_free_consultation ? 'Offered' : 'Not offered'}
                  </Badge>
                ),
              },
              {
                label: 'Fee items',
                value: `${data.fees.length} ${data.fees.length === 1 ? 'entry' : 'entries'}`,
              },
            ]}
          />
          <div className="mt-4 rounded-lg border border-slate-100 bg-slate-50/70 p-3">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Fee description
            </p>
            <p className="mt-1 whitespace-pre-line text-sm text-slate-700">
              {data.fee_description || (
                <span className="text-slate-400">No fee description provided.</span>
              )}
            </p>
          </div>
          {data.fees.length > 0 && (
            <ul className="mt-3 divide-y divide-slate-100 rounded-lg border border-slate-200">
              {data.fees.map((fee) => (
                <li key={fee.id} className="flex items-start justify-between gap-3 px-3 py-2.5 text-sm">
                  <div className="min-w-0">
                    <p className="font-medium text-slate-900">
                      {fee.description || formatLabel(fee.feeType, 'Fee item')}
                    </p>
                    <p className="text-xs text-slate-500">
                      {[fee.practiceArea, formatLabel(fee.feeType, ''), formatLabel(fee.vatType, '')]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                    {fee.notes && <p className="mt-0.5 text-xs text-slate-500">{fee.notes}</p>}
                  </div>
                  {fee.price && (
                    <span className="shrink-0 font-semibold text-slate-900">
                      {formatMoneyOr(fee.price)}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </SectionCard>

        <SectionCard
          icon={Star}
          title="Google Reviews & Sync"
          subtitle="Google Business rating sync and public visibility"
          actionTo="/solicitor/portal/reviews"
          actionLabel="Review settings"
        >
          <DetailGrid
            items={[
              {
                label: 'Google rating',
                value:
                  data.google_rating !== null ? (
                    <RatingStars
                      rating={data.google_rating}
                      reviewCount={data.google_reviews_count}
                      size="sm"
                    />
                  ) : (
                    EMPTY
                  ),
              },
              { label: 'Reviews count', value: data.google_reviews_count.toLocaleString() },
              {
                label: 'Sync status',
                value: data.google_sync_status ? (
                  <Badge variant={statusVariant(data.google_sync_status)} size="sm">
                    {formatLabel(data.google_sync_status)}
                  </Badge>
                ) : (
                  EMPTY
                ),
              },
              {
                label: 'Show Google rating',
                value: (
                  <span className="inline-flex items-center gap-1.5">
                    {data.show_google_rating ? (
                      <>
                        <Eye size={14} className="text-emerald-600" />
                        <span>Visible on listing</span>
                      </>
                    ) : (
                      <>
                        <EyeOff size={14} className="text-slate-400" />
                        <span className="text-slate-500">Hidden</span>
                      </>
                    )}
                  </span>
                ),
              },
              { label: 'Google Place ID', value: data.google_place_id || EMPTY },
              { label: 'Last synced', value: formatDateOr(data.google_last_synced_at, 'Never') },
            ]}
          />
          {data.reviews.length > 0 ? (
            <ul className="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-200">
              {data.reviews.slice(0, 3).map((review) => (
                <li key={review.id} className="space-y-1 px-3 py-2.5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-slate-900">{review.author}</span>
                    {review.rating !== null && <RatingStars rating={review.rating} size="sm" />}
                  </div>
                  {review.text && <p className="line-clamp-2 text-xs text-slate-600">{review.text}</p>}
                  {review.date && <p className="text-[11px] text-slate-400">{review.date}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-lg border border-dashed border-slate-200 px-3 py-2.5 text-xs text-slate-500">
              No Google reviews imported yet.
            </p>
          )}
        </SectionCard>

        <SectionCard
          icon={FileCheck2}
          title="Compliance & Listing Lifecycle"
          subtitle="Verification documents, listing status, and timestamps"
        >
          <div className="space-y-4">
            <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200">
              {documents.map(({ label, path }) => {
                const fileName = path ? path.split('/').pop() || path : '';
                const docHref = safeHref(path);
                return (
                  <li key={label} className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm">
                    <span className="flex items-center gap-2 font-medium text-slate-800">
                      {path ? (
                        <FileCheck2 size={15} className="shrink-0 text-emerald-600" />
                      ) : (
                        <FileWarning size={15} className="shrink-0 text-amber-500" />
                      )}
                      {label}
                    </span>
                    {path ? (
                      docHref ? (
                        <a
                          href={docHref}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex max-w-[180px] items-center gap-1 truncate text-xs font-semibold text-legalBlue hover:underline"
                        >
                          <span className="truncate">{fileName}</span>
                          <ExternalLink size={11} className="shrink-0" />
                        </a>
                      ) : (
                        <Badge variant="success" size="sm" className="max-w-[180px] truncate">
                          {fileName}
                        </Badge>
                      )
                    ) : (
                      <Badge variant="slate" size="sm">
                        Not uploaded
                      </Badge>
                    )}
                  </li>
                );
              })}
            </ul>

            <DetailGrid
              items={[
                {
                  label: 'Application status',
                  value: data.application_status ? (
                    <Badge variant={statusVariant(data.application_status)} size="sm">
                      {formatLabel(data.application_status)}
                    </Badge>
                  ) : (
                    EMPTY
                  ),
                },
                {
                  label: 'Listing status',
                  value: data.listing_status ? (
                    <Badge variant={statusVariant(data.listing_status)} size="sm">
                      {formatLabel(data.listing_status)}
                    </Badge>
                  ) : (
                    EMPTY
                  ),
                },
                {
                  label: 'Listing visibility',
                  value: data.listing_visibility ? (
                    <Badge variant={statusVariant(data.listing_visibility)} size="sm">
                      {formatLabel(data.listing_visibility)}
                    </Badge>
                  ) : (
                    EMPTY
                  ),
                },
                {
                  label: 'Onboarding step',
                  value: data.onboarding_step !== null ? `Step ${data.onboarding_step}` : EMPTY,
                },
                {
                  label: 'Submitted at',
                  value: formatDateOr(data.submitted_at, 'Not submitted'),
                },
                {
                  label: 'Approved at',
                  value: formatDateOr(data.approved_at, 'Not approved yet'),
                },
                { label: 'Created at', value: formatDateOr(data.created_at) },
                { label: 'Last updated', value: formatDateOr(data.updated_at) },
              ]}
            />
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
