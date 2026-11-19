import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Scale, ArrowRight, Trash2 } from 'lucide-react';
import { useCompareStore } from '../../../stores/useCompareStore';
import { CompareChip } from './CompareChip';
import { Button } from '../../../components/ui/Button';

export const CompareDock: React.FC = () => {
  const { selectedSolicitors, removeSolicitor, clearCompare, maxLimit } = useCompareStore();
  const navigate = useNavigate();
  const location = useLocation();

  // Don't render dock if nothing selected, or if user is already on the compare page
  if (selectedSolicitors.length === 0 || location.pathname === '/compare') {
    return null;
  }

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 p-3 sm:p-4 pointer-events-none">
      <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md border border-slate-300 rounded-2xl shadow-dock p-3 sm:p-4 pointer-events-auto transition-all animate-in slide-in-from-bottom-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Left section: title and chips */}
          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 pr-2 border-r border-slate-200">
              <Scale className="w-4 h-4 text-brand-700" />
              <span>Compare ({selectedSolicitors.length}/{maxLimit})</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {selectedSolicitors.map((solicitor) => (
                <CompareChip
                  key={solicitor.id}
                  solicitor={solicitor}
                  onRemove={removeSolicitor}
                />
              ))}
            </div>
          </div>

          {/* Right section: action buttons */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={clearCompare}
              className="text-xs text-slate-500 hover:text-red-600 px-2 py-1.5 rounded-lg transition-colors flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Clear</span>
            </button>

            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate('/compare')}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Compare Side-by-Side
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
