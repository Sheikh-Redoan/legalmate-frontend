import React from 'react';
import { SavedSolicitorsGrid } from '../../components/SavedSolicitorsGrid';
import type { SavedSolicitor } from '@/types/clientPortal.types';

interface SavedSolicitorsTabProps {
  saved: SavedSolicitor[];
}

export const SavedSolicitorsTab: React.FC<SavedSolicitorsTabProps> = ({ saved }) => {
  return (
    <div>
      <h2 className="text-2xl font-serif font-semibold mb-3">Saved Solicitors ({saved.length})</h2>
      <SavedSolicitorsGrid solicitors={saved} />
    </div>
  );
};
