export type PreferredContactMethod = 'phone' | 'email' | 'video';
export type EnquiryStatus = 'requested' | 'accepted' | 'pending' | 'responded' | 'declined' | 'completed';

export interface EnquiryPayload {
  solicitorId: string;
  fullName: string;
  email: string;
  phone: string;
  practiceArea: string;
  preferredContactMethod: PreferredContactMethod;
  summary: string;
  urgency: 'routine' | 'urgent' | 'immediate';
  postcode?: string;
  consentGiven: boolean;
}

export interface Enquiry {
  id: string;
  reference?: string;
  subject?: string;
  solicitorAvatar?: string;
  solicitorPhone?: string;
  solicitorEmail?: string;
  solicitorId: string;
  solicitorName: string;
  firmName: string;
  clientId?: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  practiceArea: string;
  preferredContactMethod: PreferredContactMethod;
  summary: string;
  urgency: 'routine' | 'urgent' | 'immediate';
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
  privateNotes?: string;
  outcomeStatus?: string;
}
