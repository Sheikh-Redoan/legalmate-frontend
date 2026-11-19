import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Solicitor } from '../types/solicitor.types';
import { MAX_COMPARE_LIMIT } from '../config/constants';

interface CompareState {
  selectedSolicitors: Solicitor[];
  maxLimit: number;
  addSolicitor: (solicitor: Solicitor) => boolean;
  removeSolicitor: (id: string) => void;
  clearCompare: () => void;
  isSelected: (id: string) => boolean;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      selectedSolicitors: [],
      maxLimit: MAX_COMPARE_LIMIT,

      addSolicitor: (solicitor) => {
        const { selectedSolicitors, maxLimit } = get();
        if (selectedSolicitors.length >= maxLimit) {
          return false;
        }
        if (!selectedSolicitors.some((s) => s.id === solicitor.id)) {
          set({ selectedSolicitors: [...selectedSolicitors, solicitor] });
          return true;
        }
        return false;
      },

      removeSolicitor: (id) =>
        set((state) => ({
          selectedSolicitors: state.selectedSolicitors.filter((s) => s.id !== id),
        })),

      clearCompare: () => set({ selectedSolicitors: [] }),

      isSelected: (id) => get().selectedSolicitors.some((s) => s.id === id),
    }),
    {
      name: 'legalmate_compare_session',
    }
  )
);
