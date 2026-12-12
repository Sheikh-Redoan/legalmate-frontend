export type EnquiryFilterStatus = 'all' | 'new' | 'contacted' | 'closed';

export type SolicitorEnquiryStatus = 'pending' | 'responded' | 'closed' | 'cancelled';

export type SolicitorEnquiryOutcome =
  | 'instructed'
  | 'not_proceeding'
  | 'referred_out'
  | 'duplicate';

export interface SolicitorEnquiryCounts {
  all: number;
  new: number;
  contacted: number;
  closed: number;
}

export interface SolicitorEnquiryListItem {
  id: number;
  client_name: string;
  status_badge: string;
  practice_area: string;
  preferred_contact_method: string;
  message_excerpt: string;
  received_at: string;
}

export interface SolicitorEnquiryMeta {
  current_page: number;
  last_page: number;
  total: number;
}

export interface SolicitorEnquiriesListResponse {
  success: boolean;
  counts: SolicitorEnquiryCounts;
  data: SolicitorEnquiryListItem[];
  meta: SolicitorEnquiryMeta;
  message?: string;
}

export interface SolicitorEnquiryDetail {
  id: number;
  client_name: string;
  client_email: string | null;
  client_phone: string | null;
  preferred_contact_method: string;
  practice_area: string;
  message: string;
  status: SolicitorEnquiryStatus | string;
  status_badge: string;
  outcome: string | null;
  private_notes: string | null;
  received_at: string;
}

export interface SolicitorEnquiryDetailResponse {
  success: boolean;
  data: SolicitorEnquiryDetail;
  message?: string;
}

export interface UpdateEnquiryStatusResponse {
  success: boolean;
  message: string;
  status: SolicitorEnquiryStatus | string;
}

export interface SaveEnquiryNoteResponse {
  success: boolean;
  message: string;
}

export interface SetEnquiryOutcomeResponse {
  success: boolean;
  message: string;
  outcome: string | null;
}

export interface SolicitorEnquiriesQueryParams {
  status?: EnquiryFilterStatus;
  page?: number;
  search?: string;
}

