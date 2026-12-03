import { create } from 'zustand';
import { SolicitorFilterParams } from '../types/solicitor.types';

interface FilterState {
  filters: SolicitorFilterParams;
  setFilter: <K extends keyof SolicitorFilterParams>(key: K, value: SolicitorFilterParams[K]) => void;
  setFilters: (filters: Partial<SolicitorFilterParams>) => void;
  resetFilters: () => void;
}

const defaultFilters: SolicitorFilterParams = {
  query: '',
  practiceArea: '',
  location: '',
  distanceMiles: undefined,
  feeType: '',
  priceRange: undefined,
  maxHourlyRate: undefined,
  minRating: undefined,
  sraVerifiedOnly: false,
  freeConsultationOnly: false,
  videoConsultationOnly: false,
  legalAidOnly: false,
  languages: [],
  sortBy: 'best_match',
  page: 1,
  perPage: 10,
};

export const useFilterStore = create<FilterState>((set) => ({
  filters: defaultFilters,
  setFilter: (key, value) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: value,
        page: key === 'page' ? (value as number) : 1, // reset page on criteria change
      },
    })),
  setFilters: (newFilters) =>
    set((state) => ({
      filters: {
        ...state.filters,
        ...newFilters,
      },
    })),
  resetFilters: () => set({ filters: defaultFilters }),
}));
