import { FeeItem, SolicitorFeeStructure } from './fee.types';

export interface LocationInfo {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  county?: string;
  postcode: string;
  latitude: number;
  longitude: number;
  distanceMiles?: number;
}

export interface GoogleReview {
  id: string;
  authorName: string;
  rating: number;
  relativeTime: string;
  text: string;
  profilePhotoUrl?: string;
}

export interface Solicitor {
  id: string;
  slug: string;
  name: string;
  title: string;
  firmName: string;
  sraNumber: string;
  isSraVerified: boolean;
  avatarUrl?: string;
  avatarInitials: string;
  bio: string;
  yearsExperience: number;
  location: LocationInfo;
  practiceAreas: string[];
  specialisms: string[];
  languages: string[];
  rating: number;
  reviewCount: number;
  googlePlaceId?: string;
  reviews?: GoogleReview[];
  feeStructure: SolicitorFeeStructure;
  responseRatePercent: number;
  averageResponseTime: string; // e.g. "Within 2 hours"
  phone: string;
  email: string;
  websiteUrl?: string;
  acceptingNewClients: boolean;
  videoConsultationAvailable: boolean;
  badges?: string[];
}

export interface SolicitorFilterParams {
  query?: string;
  practiceArea?: string;
  location?: string;
  distanceMiles?: number;
  feeType?: string;
  maxHourlyRate?: number;
  minRating?: number;
  sraVerifiedOnly?: boolean;
  freeConsultationOnly?: boolean;
  videoConsultationOnly?: boolean;
  acceptingNewClientsOnly?: boolean;
  eveningAppointmentsOnly?: boolean;
  legalAidOnly?: boolean;
  languages?: string[];
  sortBy?: 'recommended' | 'rating' | 'distance' | 'price_low' | 'price_high';
  page?: number;
  perPage?: number;
}
