import { formatDateTimeUk } from '@/utils/formatters';
import type {
  EnquiryFilterStatus,
  SolicitorEnquiryOutcome,
  SolicitorEnquiryStatus,
} from '../types/solicitorEnquiry.types';

export const ENQUIRY_FILTER_TABS: ReadonlyArray<{
  value: EnquiryFilterStatus;
  label: string;
}> = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'closed', label: 'Closed' },
];

export const ENQUIRY_STATUS_OPTIONS: ReadonlyArray<{
  value: SolicitorEnquiryStatus;
  label: string;
  description: string;
}> = [
  { value: 'pending', label: 'Pending', description: 'Awaiting initial response' },
  { value: 'responded', label: 'Responded', description: 'Client has been contacted' },
  { value: 'closed', label: 'Closed', description: 'Enquiry concluded' },
  { value: 'cancelled', label: 'Cancelled', description: 'Withdrawn or cancelled' },
];

export const ENQUIRY_OUTCOME_OPTIONS: ReadonlyArray<{
  value: SolicitorEnquiryOutcome;
  label: string;
}> = [
  { value: 'instructed', label: 'Instructed (Client retained)' },
  { value: 'not_proceeding', label: 'Not proceeding' },
  { value: 'referred_out', label: 'Referred out' },
  { value: 'duplicate', label: 'Duplicate enquiry' },
];

const STATUS_BADGE_STYLES: Record<string, string> = {
  new: 'bg-blue-50 text-brand-700 border-blue-200',
  pending: 'bg-blue-50 text-brand-700 border-blue-200',
  contacted: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  responded: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  closed: 'bg-slate-100 text-slate-700 border-slate-200',
  cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
};

const CONTACT_METHOD_LABELS: Record<string, string> = {
  email: 'Email',
  phone: 'Phone',
  video: 'Video call',
};

const OUTCOME_LABELS: Record<string, string> = Object.fromEntries(
  ENQUIRY_OUTCOME_OPTIONS.map((option) => [option.value, option.label])
);

const STATUS_BADGE_LABELS: Record<SolicitorEnquiryStatus, string> = {
  pending: 'New',
  responded: 'Contacted',
  closed: 'Closed',
  cancelled: 'Cancelled',
};

export function getStatusBadgeLabel(status?: string | null): string {
  if (!status) return 'Unknown';
  const key = status.trim().toLowerCase() as SolicitorEnquiryStatus;
  return STATUS_BADGE_LABELS[key] ?? status;
}

export function getStatusBadgeStyle(statusOrBadge?: string | null): string {
  const key = (statusOrBadge ?? '').trim().toLowerCase();
  return STATUS_BADGE_STYLES[key] ?? 'bg-slate-100 text-slate-700 border-slate-200';
}

export function formatContactMethod(method?: string | null): string {
  if (!method) return 'Not specified';
  const key = method.trim().toLowerCase();
  return CONTACT_METHOD_LABELS[key] ?? method;
}

export function formatOutcomeLabel(outcome?: string | null): string {
  if (!outcome) return '';
  return OUTCOME_LABELS[outcome] ?? outcome.replaceAll('_', ' ');
}

export function formatEnquiryDate(value?: string | null): string {
  if (!value) return '';
  if (/^\d{4}-\d{2}-\d{2}/.test(value)) {
    return formatDateTimeUk(value);
  }
  return value;
}
