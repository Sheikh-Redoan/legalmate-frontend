import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ArrowRight } from 'lucide-react';
import { Solicitor } from '../../../types/solicitor.types';
import { SolicitorCard } from '../../solicitors/components/SolicitorCard';
import { Button } from '../../../components/ui/Button';

export interface SavedSolicitorsGridProps {
  solicitors: Solicitor[];
}

export const SavedSolicitorsGrid: React.FC<SavedSolicitorsGridProps> = ({ solicitors }) => {
  if (solicitors.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-card">
        <Bookmark className="w-10 h-10 text-slate-300 mx-auto mb-3" />
        <h3 className="text-base font-bold font-serif text-slate-900">
          No Shortlisted Solicitors Yet
        </h3>
        <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto mb-5 leading-relaxed">
          While searching our directory, bookmark verified practitioners to compare them later or request fixed fee quotes.
        </p>
        <Link to="/find-solicitor">
          <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
            Explore Solicitor Directory
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {solicitors.map((solicitor) => (
        <SolicitorCard key={solicitor.id} solicitor={solicitor} />
      ))}
    </div>
  );
};
