import { FeeItem } from './fee.types';

export interface OnboardingFormData {
  // Step 1: Basic Profile
  firstName: string;
  lastName: string;
  title: string;
  bio: string;
  yearsQualified: number;
  avatarUrl?: string;

  // Step 2: Practice Areas & Specialisms
  primaryPracticeAreas: string[];
  specialisms: string[];
  languages: string[];

  // Step 3: Fee Structure & Transparent Pricing
  consultationType: 'free' | 'paid';
  consultationFee: number;
  consultationDuration: number;
  hourlyRateFrom: number;
  hourlyRateTo: number;
  customFees: FeeItem[];
  legalAidAvailable: boolean;
  noWinNoFeeAvailable: boolean;

  // Step 4: Office & Location
  firmName: string;
  sraNumber: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  postcode: string;
  coverageRadiusMiles: number;

  // Step 5: Google Reviews Integration
  googlePlaceId?: string;
  syncGoogleReviews: boolean;

  // Step 6: Review & Confirmation
  confirmedAccurate: boolean;
  agreedToListingTerms: boolean;
}
