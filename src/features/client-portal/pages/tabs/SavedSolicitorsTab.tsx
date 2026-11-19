import React from 'react';
import { SavedSolicitorsGrid } from '../../components/SavedSolicitorsGrid';
import type { SavedSolicitor } from '@/types/clientPortal.types';

interface SavedSolicitorsTabProps {
  saved: SavedSolicitor[];
}

export const SavedSolicitorsTab: React.FC<SavedSolicitorsTabProps> = ({ saved }) => {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-6">Saved Solicitors</h2>
      <SavedSolicitorsGrid solicitors={saved} />
    </div>
  );
};
