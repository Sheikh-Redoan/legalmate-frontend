import { useCallback, useEffect, useState, type ComponentType, type FormEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/stores/useAuthStore';
import { Button } from '@/components/ui/Button';
import { SEOHead } from '@/components/seo/SEOHead';
import { apiErrorMessage, apiFieldErrors } from '@/api/axiosClient';
import { getInitials } from '@/utils/formatters';
import { publicApi } from '@/features/public/services/publicApi';
import { solicitorGet, solicitorPost } from '@/features/lawyer-portal/services/solicitorApi';
import {
  ProfileExtendedSections,
  ProfileHeroCard,
} from '@/features/lawyer-portal/profile-management/components/ProfileOverviewSections';
import { FeesFields, LocationFields, ProfileFields, ServicesFields, type Fields } from './EditorFields';
import {
  feesBody,
  feesDraft,
  hasAreaCatalogue,
  locationBody,
  locationDraft,
  profileBody,
  profileDraft,
  profileOverview,
  servicesBody,
  servicesDraft,
  tabInfo,
  type EditorTab,
  type ProfileOverview,
} from './editorData';

const loadProfile = async () => profileDraft(await solicitorGet('profile'));
const loadServices = async () => {
  const saved = await solicitorGet('services');
  return servicesDraft(saved, hasAreaCatalogue(saved) ? undefined : await publicApi.getAllPracticeAreas());
};
const loadLocation = async () => locationDraft(await solicitorGet('location'));
const loadFees = async () => {
  const [fees, services] = await Promise.all([solicitorGet('fees'), loadServices()]);
  return feesDraft(fees, services);
};

export interface StepSummary {
  title: string;
  detail: string;
}
type EditorProps = {
  tab: EditorTab;
  title?: string;
  description?: string;
  part?: 'address' | 'contact';
  onAddressNext?: () => void;
  onSaved?: (summary: StepSummary[]) => void;
  onBack?: () => void;
};

type FormProps<T> = EditorProps & {
  load: () => Promise<T>;
  body: (value: T) => object;
  summary: (value: T) => StepSummary[];
  FieldsComponent: ComponentType<Fields<T> & { part?: 'address' | 'contact' }>;
  afterHeader?: ReactNode;
  afterForm?: ReactNode;
};
const message = apiErrorMessage;

function EditorForm<T extends object>({
  tab,
  title,
  description,
  part,
  onBack,
  onSaved,
  onAddressNext,
  load,
  body,
  summary,
  FieldsComponent,
  afterHeader,
  afterForm,
}: FormProps<T>) {
  const navigate = useNavigate();
  const cache = useQueryClient();
  const userId = useAuthStore((s) => s.user?.id);
  const [draft, setDraft] = useState<T | null>(null);
  const [version, setVersion] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    let current = true;
    load()
      .then((data) => {
        if (current) setDraft(data);
      })
      .catch((e) => {
        if (current) setError(message(e));
      });
    return () => {
      current = false;
    };
  }, [load, version]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!draft || saving) return;
    if (part === 'address' && onAddressNext) {
      onAddressNext();
      return;
    }
    if (!dirty && onSaved) {
      onSaved(summary(draft));
      return;
    }
    setSaving(true);
    setError('');
    setFieldErrors({});
    setSaved(false);
    try {
      const responseData = await solicitorPost<Record<string, unknown>>(tab, body(draft));
      if (tab === 'profile') {
        const updated = responseData && typeof responseData === 'object' ? responseData : {};
        const p = draft as ReturnType<typeof profileDraft>;
        const nextName = (typeof updated.name === 'string' && updated.name) || p.name.trim();
        const nextFirm = (typeof updated.firm_name === 'string' && updated.firm_name) || p.firm_name.trim();
        useAuthStore.getState().updateUser({
          name: nextName,
          firmName: nextFirm,
          avatarInitials: getInitials(nextName),
        });
      }
      void cache.invalidateQueries({
        queryKey: ['solicitor', userId, 'dashboard', undefined],
        exact: true,
      });
      setDirty(false);
      if (onSaved) onSaved(summary(draft));
      else {
        setSaved(true);
        setDraft(null);
        setVersion((v) => v + 1);
      }
    } catch (e) {
      setError(message(e));
      setFieldErrors(apiFieldErrors(e));
    } finally {
      setSaving(false);
    }
  }

  const name = title ?? tabInfo[tab][0];
  return (
    <div className={onSaved ? undefined : 'mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6'}>
      <form onSubmit={submit} className={onSaved ? 'space-y-4' : 'space-y-5'}>
        <SEOHead title={`${name} | Solicitor Portal`} />
        <div className={onSaved ? 'space-y-5 rounded-xl border bg-white p-4 sm:p-7' : 'space-y-5'}>
          <header className="flex items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">{name}</h1>
              <p className="mt-1 text-sm text-slate-500">{description ?? tabInfo[tab][1]}</p>
            </div>
            {!onSaved && draft && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                aria-expanded={preview}
                onClick={() => setPreview(!preview)}
              >
                Preview
              </Button>
            )}
          </header>
          {afterHeader}
          {preview && draft && (
            <div className="space-y-2 rounded-xl border bg-white p-4">
              <h2 className="font-semibold">Preview of your details</h2>
              {summary(draft).map((s) => (
                <p key={s.title} className="whitespace-pre-line break-words text-sm">
                  <strong>{s.title}:</strong> {s.detail || 'Not provided'}
                </p>
              ))}
            </div>
          )}
          {!onSaved && (
            <aside className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-slate-700">
              <strong>Changes may be reviewed</strong>
              <p>Saving updates your profile details. It does not submit or publish your listing.</p>
            </aside>
          )}
          {saved && (
            <p role="status" className="text-sm text-emerald-700">
              Changes saved.
            </p>
          )}
          {error && (
            <div role="alert" className="space-y-2 rounded-lg bg-red-50 p-3 text-sm text-red-800">
              <p>
                {draft ? 'Could not save changes' : 'Could not load this section'}: {error}
              </p>
              {!draft && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setError('');
                    setVersion((v) => v + 1);
                  }}
                >
                  Retry
                </Button>
              )}
            </div>
          )}
          {!draft && !error && (
            <p role="status" className="text-sm text-slate-500">
              Loading your details…
            </p>
          )}
          {draft && (
            <fieldset disabled={saving} className="min-w-0 space-y-4">
              <FieldsComponent
                part={part}
                value={draft}
                errors={fieldErrors}
                change={(next) => {
                  setDraft(next);
                  setDirty(true);
                  setSaved(false);
                  setError('');
                  setFieldErrors({});
                }}
              />
            </fieldset>
          )}
        </div>
        <footer
          className={`flex items-center gap-3 ${onSaved ? 'justify-between' : 'sticky bottom-0 justify-end rounded-xl border bg-white p-3'}`}
        >
          <Button
            type="button"
            variant="ghost"
            disabled={saving || (!!onSaved && !onBack)}
            onClick={onBack ?? (() => navigate(-1))}
          >
            {onSaved ? 'Back' : 'Cancel'}
          </Button>
          <Button type="submit" isLoading={saving} disabled={!draft || (!dirty && !onSaved)}>
            {onSaved ? (part === 'address' ? 'Continue' : 'Save and continue') : 'Save changes'}
          </Button>
        </footer>
      </form>
      {afterForm}
    </div>
  );
}

function ProfileTabEditor(props: EditorProps) {
  const [overview, setOverview] = useState<ProfileOverview | null>(null);
  const load = useCallback(async () => {
    const raw = await solicitorGet('profile');
    setOverview(profileOverview(raw));
    return profileDraft(raw);
  }, []);

  return (
    <EditorForm
      key="profile"
      {...props}
      load={props.onSaved ? loadProfile : load}
      body={profileBody}
      FieldsComponent={ProfileFields}
      afterHeader={!props.onSaved && overview ? <ProfileHeroCard data={overview} /> : undefined}
      afterForm={!props.onSaved && overview ? <ProfileExtendedSections data={overview} /> : undefined}
      summary={(p) => [
        {
          title: 'Basic information',
          detail: [p.name, p.firm_name, p.job_title, p.sra_number, p.bio].filter(Boolean).join('\n'),
        },
      ]}
    />
  );
}

export function SolicitorEditor(props: EditorProps) {
  switch (props.tab) {
    case 'profile':
      return <ProfileTabEditor {...props} />;
    case 'services':
      return (
        <EditorForm
          key="services"
          {...props}
          load={loadServices}
          body={servicesBody}
          FieldsComponent={ServicesFields}
          summary={(s) => [
            {
              title: 'Practice areas',
              detail:
                s.areas
                  .filter((a) => s.ids.includes(a.id))
                  .map((a) => [a.name, ...(s.tags[a.id] ?? [])].join(' · '))
                  .join('\n') || 'No areas selected',
            },
          ]}
        />
      );
    case 'fees':
      return (
        <EditorForm
          key="fees"
          {...props}
          load={loadFees}
          body={feesBody}
          FieldsComponent={FeesFields}
          summary={(f) => [
            {
              title: 'Fees',
              detail:
                f.rows
                  .map(
                    (r) =>
                      `${r.service_description} · £${r.price} (${r.fee_type.replaceAll('_', ' ')}, ${r.vat_type.replaceAll('_', ' ')})`
                  )
                  .join('\n') || 'No fees listed',
            },
          ]}
        />
      );
    case 'location':
      return (
        <EditorForm
          key="location"
          {...props}
          load={loadLocation}
          body={locationBody}
          FieldsComponent={LocationFields}
          summary={(l) => [
            {
              title: 'Location',
              detail: [l.office_address, l.city, l.postcode, l.service_area].filter(Boolean).join(', '),
            },
            {
              title: 'Contact & professional',
              detail: [l.public_email, l.phone, l.website].filter(Boolean).join(' · '),
            },
          ]}
        />
      );
  }
}
