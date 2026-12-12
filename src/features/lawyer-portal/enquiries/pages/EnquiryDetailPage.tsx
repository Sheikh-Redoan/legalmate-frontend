import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Lock,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
} from 'lucide-react';
import { clsx } from 'clsx';
import { apiErrorMessage } from '@/api/axiosClient';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import { Skeleton } from '@/components/ui/Skeleton';
import { Textarea } from '@/components/ui/Textarea';
import { useToast } from '@/context/ToastContext';
import { getInitials } from '@/utils/formatters';
import { PortalPage } from '../../layout/PortalPage';
import { ContactMethodBadge, EnquiryStatusBadge } from '../components/EnquiryBadges';
import {
  useSaveEnquiryNote,
  useSetEnquiryOutcome,
  useSolicitorEnquiryDetail,
  useUpdateEnquiryStatus,
} from '../hooks/useSolicitorEnquiries';
import type {
  SolicitorEnquiryDetail,
  SolicitorEnquiryOutcome,
  SolicitorEnquiryStatus,
} from '../types/solicitorEnquiry.types';
import {
  ENQUIRY_OUTCOME_OPTIONS,
  ENQUIRY_STATUS_OPTIONS,
  formatEnquiryDate,
  formatOutcomeLabel,
} from '../utils/enquiryUi';

function DetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Skeleton variant="circular" className="h-12 w-12" />
        <div className="space-y-2">
          <Skeleton className="h-6 w-52" />
          <Skeleton className="h-4 w-36" />
        </div>
      </div>
      <div className="grid lg:grid-cols-[1.55fr_1fr] gap-6">
        <div className="space-y-6">
          <Card className="p-6 space-y-4">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-24 w-full" />
          </Card>
          <Card className="p-6 space-y-4">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-16 w-full" />
          </Card>
        </div>
        <div className="space-y-6">
          <Card className="p-6 space-y-3">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-24 w-full" />
          </Card>
          <Card className="p-6 space-y-3">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-28 w-full" />
          </Card>
        </div>
      </div>
    </div>
  );
}

function InlineError({ error }: { error: unknown }) {
  if (!error) return null;
  return (
    <p role="alert" className="mt-2.5 flex items-start gap-1.5 text-xs font-medium text-red-600">
      <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
      <span>{apiErrorMessage(error)}</span>
    </p>
  );
}

function DetailContent({ enquiry }: { enquiry: SolicitorEnquiryDetail }) {
  const id = String(enquiry.id);
  const toast = useToast();

  const statusMutation = useUpdateEnquiryStatus(id);
  const noteMutation = useSaveEnquiryNote(id);
  const outcomeMutation = useSetEnquiryOutcome(id);

  const [pendingStatus, setPendingStatus] = useState<SolicitorEnquiryStatus | null>(null);
  const [draftNote, setDraftNote] = useState<string | null>(null);
  const [noteSavedRecently, setNoteSavedRecently] = useState(false);
  const [draftOutcome, setDraftOutcome] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const savedNoteValue = enquiry.private_notes ?? '';
  const note = draftNote ?? savedNoteValue;
  const isNoteDirty = note !== savedNoteValue;
  const selectedOutcome = draftOutcome ?? (enquiry.outcome || 'instructed');

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      toast.success(field === 'email' ? 'Email copied' : 'Phone number copied');
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      toast.error('Unable to copy to clipboard');
    }
  };

  const handleStatusChange = (nextStatus: SolicitorEnquiryStatus) => {
    if (nextStatus === enquiry.status || statusMutation.isPending) return;
    setPendingStatus(nextStatus);
    statusMutation.mutate(nextStatus, {
      onSuccess: (res) => {
        toast.success(res.message || 'Enquiry status updated successfully.');
      },
      onError: (err) => {
        toast.error('Failed to update status', apiErrorMessage(err));
      },
      onSettled: () => {
        setPendingStatus(null);
      },
    });
  };

  const handleSaveNote = () => {
    noteMutation.mutate(note, {
      onSuccess: (res) => {
        setDraftNote(null);
        setNoteSavedRecently(true);
        toast.success(res.message || 'Private note saved successfully.');
        setTimeout(() => setNoteSavedRecently(false), 2500);
      },
      onError: (err) => {
        toast.error('Failed to save note', apiErrorMessage(err));
      },
    });
  };

  const handleSaveOutcome = () => {
    if (!selectedOutcome) return;
    outcomeMutation.mutate(selectedOutcome, {
      onSuccess: (res) => {
        setDraftOutcome(null);
        toast.success(res.message || 'Enquiry closed with outcome.');
      },
      onError: (err) => {
        toast.error('Failed to update outcome', apiErrorMessage(err));
      },
    });
  };

  const outcomeSelectOptions = ENQUIRY_OUTCOME_OPTIONS.some((o) => o.value === selectedOutcome)
    ? [...ENQUIRY_OUTCOME_OPTIONS]
    : [
        ...ENQUIRY_OUTCOME_OPTIONS,
        {
          value: selectedOutcome as SolicitorEnquiryOutcome,
          label: formatOutcomeLabel(selectedOutcome),
        },
      ];

  return (
    <div className="space-y-6">
      {/* Header Summary Card */}
      <Card className="p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 border border-brand-100 text-base font-bold text-legalBlue">
              {getInitials(enquiry.client_name)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl font-bold text-slate-900">
                  {enquiry.client_name || 'Client enquiry'}
                </h2>
                <EnquiryStatusBadge
                  label={enquiry.status_badge || enquiry.status}
                  statusKey={enquiry.status}
                />
                <span className="text-xs font-medium text-slate-400">#{enquiry.id}</span>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
                {enquiry.received_at && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    Received {formatEnquiryDate(enquiry.received_at)}
                  </span>
                )}
                {enquiry.practice_area && (
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                    <Briefcase className="h-3.5 w-3.5 text-slate-400" />
                    {enquiry.practice_area}
                  </span>
                )}
              </div>
            </div>
          </div>

          {enquiry.preferred_contact_method && (
            <ContactMethodBadge method={enquiry.preferred_contact_method} highlight />
          )}
        </div>
      </Card>

      {/* Main Two-Column Grid */}
      <div className="grid lg:grid-cols-[1.55fr_1fr] gap-6 items-start">
        {/* Left Column: Enquiry Message + Contact & Direct Reply */}
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3.5">
              <MessageSquare className="h-4 w-4 text-legalBlue" />
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
                Client Enquiry
              </h3>
            </div>
            <p className="mt-4 whitespace-pre-wrap text-[15px] leading-relaxed text-slate-700">
              {enquiry.message || 'No message provided.'}
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="text-base font-semibold text-slate-900">Contact &amp; Respond</h3>
            <p className="mt-1 text-sm text-slate-500">
              Reach out to the client directly. LegalMate does not send messages on your behalf.
            </p>

            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500">Email address</span>
                  {enquiry.preferred_contact_method?.toLowerCase() === 'email' && (
                    <span className="rounded bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700">
                      Preferred
                    </span>
                  )}
                </div>
                {enquiry.client_email ? (
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${enquiry.client_email}`}
                      className="truncate text-sm font-semibold text-legalBlue hover:underline"
                    >
                      {enquiry.client_email}
                    </a>
                    <button
                      type="button"
                      aria-label="Copy client email"
                      onClick={() => handleCopy('email', enquiry.client_email!)}
                      className="shrink-0 rounded p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                ) : (
                  <p className="mt-1.5 text-sm text-slate-400">Not provided</p>
                )}
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500">Phone number</span>
                  {enquiry.preferred_contact_method?.toLowerCase() === 'phone' && (
                    <span className="rounded bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700">
                      Preferred
                    </span>
                  )}
                </div>
                {enquiry.client_phone ? (
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <a
                      href={`tel:${enquiry.client_phone}`}
                      className="truncate text-sm font-semibold text-slate-900 hover:text-legalBlue hover:underline"
                    >
                      {enquiry.client_phone}
                    </a>
                    <button
                      type="button"
                      aria-label="Copy client phone"
                      onClick={() => handleCopy('phone', enquiry.client_phone!)}
                      className="shrink-0 rounded p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                ) : (
                  <p className="mt-1.5 text-sm text-slate-400">Not provided</p>
                )}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {enquiry.client_email && (
                <a
                  href={`mailto:${enquiry.client_email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-800"
                >
                  <Mail className="h-4 w-4" />
                  Reply by email
                </a>
              )}
              {enquiry.client_phone && (
                <a
                  href={`tel:${enquiry.client_phone}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
                >
                  <Phone className="h-4 w-4" />
                  Call {enquiry.client_phone}
                </a>
              )}
              {enquiry.status === 'pending' && (
                <Button
                  variant="secondary"
                  isLoading={statusMutation.isPending && pendingStatus === 'responded'}
                  disabled={statusMutation.isPending}
                  onClick={() => handleStatusChange('responded')}
                  leftIcon={<CheckCircle2 className="h-4 w-4" />}
                >
                  Mark as contacted
                </Button>
              )}
            </div>
          </Card>
        </div>

        {/* Right Column: Status, Outcome, Private Notes */}
        <div className="space-y-6">
          {/* Status Card */}
          <Card className="p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-slate-900">Enquiry Status</h3>
              <EnquiryStatusBadge
                label={enquiry.status_badge || enquiry.status}
                statusKey={enquiry.status}
              />
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Update where this enquiry stands in your workflow.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {ENQUIRY_STATUS_OPTIONS.map((option) => {
                const isActive = enquiry.status === option.value;
                const isUpdatingThis = statusMutation.isPending && pendingStatus === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    disabled={isActive || statusMutation.isPending}
                    onClick={() => handleStatusChange(option.value)}
                    className={clsx(
                      'flex flex-col items-start rounded-lg border p-3 text-left transition-all',
                      isActive
                        ? 'border-legalBlue bg-brand-50/70 ring-1 ring-legalBlue'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 disabled:opacity-60 disabled:cursor-not-allowed'
                    )}
                  >
                    <div className="flex w-full items-center justify-between gap-1.5">
                      <span
                        className={clsx(
                          'text-sm font-semibold',
                          isActive ? 'text-legalBlue' : 'text-slate-900'
                        )}
                      >
                        {option.label}
                      </span>
                      {isUpdatingThis ? (
                        <RefreshCw className="h-3.5 w-3.5 animate-spin text-legalBlue" />
                      ) : isActive ? (
                        <Check className="h-3.5 w-3.5 text-legalBlue" />
                      ) : null}
                    </div>
                    <span className="mt-0.5 text-[11px] leading-snug text-slate-500">
                      {option.description}
                    </span>
                  </button>
                );
              })}
            </div>

            <InlineError error={statusMutation.error} />
          </Card>

          {/* Outcome Card */}
          <Card className="p-6">
            <h3 className="text-base font-semibold text-slate-900">Outcome</h3>
            <p className="mt-1 text-xs text-slate-500">
              Record the final outcome and close the enquiry.
            </p>

            {enquiry.outcome && (
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>Recorded outcome: {formatOutcomeLabel(enquiry.outcome)}</span>
              </div>
            )}

            <div className="mt-4 space-y-3">
              <Select
                aria-label="Enquiry outcome"
                options={outcomeSelectOptions}
                value={selectedOutcome}
                onChange={(e) => setDraftOutcome(e.target.value)}
              />
              <Button
                className="w-full"
                isLoading={outcomeMutation.isPending}
                disabled={!selectedOutcome || outcomeMutation.isPending}
                onClick={handleSaveOutcome}
              >
                {enquiry.status === 'closed' ? 'Update outcome' : 'Close enquiry with outcome'}
              </Button>
            </div>

            <InlineError error={outcomeMutation.error} />
          </Card>

          {/* Private Notes Card */}
          <Card className="p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-legalBlue" />
                <h3 className="text-base font-semibold text-slate-900">Private Notes</h3>
              </div>
              {noteSavedRecently && !isNoteDirty && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                  <Check className="h-3.5 w-3.5" />
                  Saved
                </span>
              )}
            </div>

            <Textarea
              id="private-note"
              aria-label="Private notes"
              className="mt-3"
              rows={4}
              placeholder="Add internal notes about calls, quotes, or next steps..."
              value={note}
              onChange={(e) => setDraftNote(e.target.value)}
            />

            <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
              <Lock className="h-3.5 w-3.5 text-slate-400" />
              Only visible to your firm. Never shared with the client.
            </p>

            <div className="mt-4 flex items-center justify-end">
              <Button
                variant="outline"
                isLoading={noteMutation.isPending}
                disabled={noteMutation.isPending || !isNoteDirty}
                onClick={handleSaveNote}
              >
                Save note
              </Button>
            </div>

            <InlineError error={noteMutation.error} />
          </Card>
        </div>
      </div>
    </div>
  );
}

export function EnquiryDetailPage() {
  const { id = '' } = useParams();
  const location = useLocation();
  const fromSearch =
    (location.state as { fromSearch?: string } | null)?.fromSearch ?? '';
  const backToListUrl = `/solicitor/portal/enquiries${fromSearch}`;
  const query = useSolicitorEnquiryDetail(id);

  return (
    <PortalPage
      title={query.data?.client_name ? `Enquiry from ${query.data.client_name}` : 'Enquiry details'}
      description={
        query.data?.received_at
          ? `Received ${formatEnquiryDate(query.data.received_at)}`
          : 'View client message, update enquiry status, and record private notes.'
      }
      action={
        <Link
          to={backToListUrl}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to enquiries
        </Link>
      }
    >
      {query.isLoading ? (
        <DetailSkeleton />
      ) : query.isError ? (
        <div
          role="alert"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50/70 p-5 text-red-900"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold">Unable to load enquiry details</h2>
              <p className="mt-0.5 text-sm text-red-700">{apiErrorMessage(query.error)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => query.refetch()}
              leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
            >
              Try again
            </Button>
            <Link
              to="/solicitor/portal/enquiries"
              className="inline-flex items-center rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              All enquiries
            </Link>
          </div>
        </div>
      ) : query.data ? (
        <DetailContent key={query.data.id} enquiry={query.data} />
      ) : null}
    </PortalPage>
  );
}
