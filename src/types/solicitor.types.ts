import { SolicitorFeeStructure } from './fee.types';

export interface LocationInfo {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  county?: string;
  postcode: string;
  latitude?: number;
  longitude?: number;
  distanceMiles?: number;
}

export interface GoogleReview {
  id: string;
  authorName: string;
  authorInitial?: string;
  rating: number;
  relativeTime: string;
  source?: string;
  text: string;
  profilePhotoUrl?: string;
}

export interface SolicitorOverviewDetail {
  headline: string;
  bio: string;
  canHelpWith: string[];
}

export interface SolicitorServiceSpecialism {
  id: number;
  name: string;
  slug: string;
  description: string;
  specialisms: string[];
}

export interface SolicitorFeeTier {
  type: string;
  badge: string;
  practiceArea: string;
  title: string;
  priceDisplay: string;
  vatNote?: string;
  details?: string;
}

export interface SolicitorFeesAndPricing {
  offersFreeConsultation: boolean;
  hourlyRate: number;
  consultationFee: number;
  feeDescription: string;
  disclaimer?: string;
  moreSolicitorsLink?: {
    text: string;
    url: string;
  };
  tiers: SolicitorFeeTier[];
}

export interface SolicitorLocationDetails {
  officeAddress: string;
  serviceArea: string;
  phone: string;
  email: string;
  mapPreview?: {
    title: string;
    latitude: number;
    longitude: number;
    mapUrl: string | null;
  };
}

export interface SolicitorClientReviews {
  showGoogleRating: boolean;
  googleRating: number;
  googleReviewsCount: number;
  sourceLabel?: string;
  sourceBadge?: string;
  disclaimer?: string;
  seeAllUrl?: string;
  reviews: GoogleReview[];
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
  showGoogleRating?: boolean;
  googlePlaceId?: string;
  reviews?: GoogleReview[];
  feeStructure: SolicitorFeeStructure;
  feeDescription?: string;
  profileUrl?: string;
  responseRatePercent: number;
  averageResponseTime: string; // e.g. "Within 2 hours"
  phone: string;
  email: string;
  websiteUrl?: string;
  acceptingNewClients: boolean;
  videoConsultationAvailable: boolean;
  badges?: string[];
  // Rich detail sections from /api/solicitors/:id
  overview?: SolicitorOverviewDetail;
  servicesAndSpecialisms?: SolicitorServiceSpecialism[];
  feesAndPricing?: SolicitorFeesAndPricing;
  locationDetails?: SolicitorLocationDetails;
  clientReviews?: SolicitorClientReviews;
}

export type PriceRangeBracket = 'under_150' | '150_250' | '250_350' | 'over_350';

export type SolicitorSortBy =
  | 'nearest'
  | 'best_match'
  | 'rating_desc'
  | 'price_asc'
  | 'price_desc'
  | 'recently_updated';

export interface SolicitorFilterParams {
  query?: string;
  practiceArea?: string;
  location?: string;
  lat?: number;
  lng?: number;
  distanceMiles?: number;
  feeType?: 'fixed_fee' | 'hourly_rate' | 'free_consultation' | string;
  priceRange?: PriceRangeBracket;
  maxHourlyRate?: number;
  minRating?: number;
  sraVerifiedOnly?: boolean;
  freeConsultationOnly?: boolean;
  videoConsultationOnly?: boolean;
  acceptingNewClientsOnly?: boolean;
  eveningAppointmentsOnly?: boolean;
  legalAidOnly?: boolean;
  languages?: string[];
  sortBy?: SolicitorSortBy;
  page?: number;
  perPage?: number;
}
