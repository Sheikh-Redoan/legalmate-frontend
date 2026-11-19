export type FeeType = 'fixed' | 'hourly' | 'free_consultation' | 'conditional_fee';

export interface FeeItem {
  id: string;
  serviceName: string;
  description?: string;
  feeType: FeeType;
  amount: number;
  vatIncluded: boolean;
  notes?: string;
}

export interface SolicitorFeeStructure {
  consultationType: 'free' | 'paid';
  consultationFee?: number;
  consultationDurationMinutes?: number;
  hourlyRateFrom?: number;
  hourlyRateTo?: number;
  legalAidAvailable: boolean;
  noWinNoFeeAvailable: boolean;
  customFees: FeeItem[];
}
