import { apiClient } from '../../../api/axiosClient';
import { ENDPOINTS } from '../../../api/endpoints';
import { Enquiry, EnquiryPayload } from '../../../types/enquiry.types';

export const enquiryApi = {
  submitEnquiry: async (payload: EnquiryPayload): Promise<Enquiry> => {
    try {
      const response = await apiClient.post<Enquiry>(ENDPOINTS.ENQUIRIES.SUBMIT, payload);
      return response.data;
    } catch {
      // In-memory mock response on network or local dev fallback
      const mockCreated: Enquiry = {
        id: `enq-${Date.now().toString().slice(-6)}`,
        solicitorId: payload.solicitorId,
        solicitorName: 'Solicitor Representative',
        firmName: 'Regulated Legal Practice',
        clientName: payload.fullName,
        clientEmail: payload.email,
        clientPhone: payload.phone,
        practiceArea: payload.practiceArea,
        preferredContactMethod: payload.preferredContactMethod,
        summary: payload.summary,
        urgency: payload.urgency,
        status: 'requested',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      return mockCreated;
    }
  },
};
