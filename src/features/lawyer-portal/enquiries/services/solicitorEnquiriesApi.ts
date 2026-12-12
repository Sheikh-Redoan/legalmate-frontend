import { apiClient, apiErrorMessage } from '@/api/axiosClient';
import { ENDPOINTS } from '@/api/endpoints';
import type {
  SaveEnquiryNoteResponse,
  SetEnquiryOutcomeResponse,
  SolicitorEnquiriesListResponse,
  SolicitorEnquiriesQueryParams,
  SolicitorEnquiryDetail,
  SolicitorEnquiryDetailResponse,
  SolicitorEnquiryStatus,
  UpdateEnquiryStatusResponse,
} from '../types/solicitorEnquiry.types';

function assertSuccess<T extends { success: boolean; message?: string }>(payload: T): T {
  if (!payload || typeof payload.success !== 'boolean') {
    throw new Error('Unexpected response from the solicitor enquiries service.');
  }
  if (!payload.success) {
    throw new Error(apiErrorMessage(payload));
  }
  return payload;
}

export const solicitorEnquiriesApi = {
  async getEnquiries({
    status = 'all',
    page = 1,
    search,
  }: SolicitorEnquiriesQueryParams = {}): Promise<SolicitorEnquiriesListResponse> {
    const params: Record<string, string | number> = { status };
    if (page > 1) params.page = page;
    if (search?.trim()) params.search = search.trim();

    const { data } = await apiClient.get<SolicitorEnquiriesListResponse>(
      ENDPOINTS.SOLICITOR_ENQUIRIES.LIST,
      {
        params,
        withCredentials: false,
      }
    );

    const verified = assertSuccess(data);
    return {
      ...verified,
      counts: verified.counts ?? { all: 0, new: 0, contacted: 0, closed: 0 },
      data: Array.isArray(verified.data) ? verified.data : [],
      meta: verified.meta ?? { current_page: 1, last_page: 1, total: 0 },
    };
  },

  async getEnquiryById(id: string | number): Promise<SolicitorEnquiryDetail> {
    const { data } = await apiClient.get<SolicitorEnquiryDetailResponse>(
      ENDPOINTS.SOLICITOR_ENQUIRIES.DETAIL(id),
      { withCredentials: false }
    );
    const verified = assertSuccess(data);
    if (!verified.data) {
      throw new Error('The solicitor enquiries service returned no enquiry details.');
    }
    return verified.data;
  },

  async updateStatus(
    id: string | number,
    status: SolicitorEnquiryStatus
  ): Promise<UpdateEnquiryStatusResponse> {
    const { data } = await apiClient.post<UpdateEnquiryStatusResponse>(
      ENDPOINTS.SOLICITOR_ENQUIRIES.STATUS(id),
      { status },
      { withCredentials: false }
    );
    return assertSuccess(data);
  },

  async saveNote(id: string | number, note: string): Promise<SaveEnquiryNoteResponse> {
    const { data } = await apiClient.post<SaveEnquiryNoteResponse>(
      ENDPOINTS.SOLICITOR_ENQUIRIES.NOTE(id),
      { note },
      { withCredentials: false }
    );
    return assertSuccess(data);
  },

  async setOutcome(
    id: string | number,
    outcome: string
  ): Promise<SetEnquiryOutcomeResponse> {
    const { data } = await apiClient.post<SetEnquiryOutcomeResponse>(
      ENDPOINTS.SOLICITOR_ENQUIRIES.OUTCOME(id),
      { outcome },
      { withCredentials: false }
    );
    return assertSuccess(data);
  },
};

