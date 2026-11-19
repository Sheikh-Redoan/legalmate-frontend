import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface OnboardingFormData {
  // Step 1 – Personal & Firm
  firstName: string;
  lastName: string;
  firmName: string;
  sraNumber: string;
  jobTitle: string;
  bio: string;
  // Step 2 – Practice Areas
  practiceAreas: string[];
  specialisms: string[];
  // Step 3 – Fees
  feeStructures: { type: string; description: string; from?: number; to?: number }[];
  freeConsultation: boolean;
  // Step 4 – Location
  officeAddress: string;
  postcode: string;
  city: string;
  remoteAvailable: boolean;
  // Step 5 – Photo & Media
  photoUrl: string | null;
  // Step 6 – Review & Publish
  agreedToTerms: boolean;
}

interface OnboardingStore {
  currentStep: number;
  formData: OnboardingFormData;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateFormData: (data: Partial<OnboardingFormData>) => void;
  reset: () => void;
}

const DEFAULT_FORM: OnboardingFormData = {
  firstName: '',
  lastName: '',
  firmName: '',
  sraNumber: '',
  jobTitle: '',
  bio: '',
  practiceAreas: [],
  specialisms: [],
  feeStructures: [],
  freeConsultation: false,
  officeAddress: '',
  postcode: '',
  city: '',
  remoteAvailable: false,
  photoUrl: null,
  agreedToTerms: false,
};

export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    (set) => ({
      currentStep: 1,
      formData: DEFAULT_FORM,
      setStep: (step) => set({ currentStep: step }),
      nextStep: () => set((s) => ({ currentStep: Math.min(s.currentStep + 1, 6) })),
      prevStep: () => set((s) => ({ currentStep: Math.max(s.currentStep - 1, 1) })),
      updateFormData: (data) => set((s) => ({ formData: { ...s.formData, ...data } })),
      reset: () => set({ currentStep: 1, formData: DEFAULT_FORM }),
    }),
    { name: 'legalmate-onboarding' }
  )
);
