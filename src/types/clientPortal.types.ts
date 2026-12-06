import { Enquiry } from './enquiry.types';
import { Solicitor } from './solicitor.types';

export interface Appointment {
  id: string;
  reference?: string;
  solicitorId: string;
  solicitorName: string;
  firmName: string;
  solicitorAvatar?: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  date: string;
  timeSlot: string;
  type: 'video' | 'in_person' | 'phone';
  meetingLink?: string;
  durationMinutes?: number;
  feeDescription?: string;
  status: 'confirmed' | 'accepted' | 'pending' | 'completed' | 'cancelled' | 'rescheduled';
  locationAddress?: string;
  notes?: string;
}

export interface ClientProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  postcode: string;
  notificationPreferences: {
    sms: boolean;
    email: boolean;
  };
}

export interface ClientAccountData {
  profile: ClientProfile;
  savedSolicitors: Solicitor[];
  enquiries: Enquiry[];
  appointments: Appointment[];
}

// Convenience aliases used by UI components
export type ClientAccount = ClientAccountData & {
  name: string;
  email: string;
  phone: string;
};

export type ClientEnquiry = Enquiry;

export type ClientAppointment = Appointment;

export type SavedSolicitor = Solicitor;
