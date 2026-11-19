import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { useCompareStore } from '../store/useCompareStore';
import { CompareMatrixTable } from '../components/CompareMatrixTable';
import { SEOHead } from '../../../components/seo/SEOHead';
import { Breadcrumbs } from '../../../components/layout/Breadcrumbs';
import { Button } from '../../../components/ui/Button';

export const ComparePage: React.FC = () => {
  const { selectedSolicitors, removeSolicitor, clearCompare, maxLimit } = useCompareStore();

  return (
    <>
      <SEOHead
        title="Compare UK Solicitors Side-by-Side"
        description="Compare up to 3 SRA-regulated solicitors side-by-side. Inspect verified fees, hourly rates, Google review scores, and client response rates."
        canonicalUrl="https://legalmate.co.uk/compare"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Breadcrumbs items={[{ label: 'Compare Solicitors' }]} />

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900 tracking-tight">
              Compare Solicitors Side-by-Side
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Evaluate fee structures, SRA verification, and Google review ratings to choose the right legal expert.
            </p>
          </div>

          {selectedSolicitors.length > 0 && (
            <div className="flex items-center gap-3">
              <button
                onClick={clearCompare}
                className="text-xs font-semibold text-slate-500 hover:text-red-600 flex items-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All ({selectedSolicitors.length})</span>
              </button>

              {selectedSolicitors.length < maxLimit && (
                <Link to="/find-solicitor">
                  <Button variant="outline" size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>
                    Add Another ({selectedSolicitors.length}/{maxLimit})
                  </Button>
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Comparison Content */}
        {selectedSolicitors.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-12 text-center max-w-xl mx-auto my-12">
            <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-700 flex items-center justify-center mx-auto mb-4">
              <Scale className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold font-serif text-slate-900">
              No Solicitors Selected for Comparison
            </h2>
            <p className="text-sm text-slate-600 mt-2 mb-6 leading-relaxed">
              Browse our verified solicitor directory and click the <strong>"Compare"</strong> button on up to 3 solicitor cards to evaluate their fees and credentials side-by-side.
            </p>
            <Link to="/find-solicitor">
              <Button variant="primary" size="md">
                Browse Solicitor Directory
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            <CompareMatrixTable
              solicitors={selectedSolicitors}
              onRemove={removeSolicitor}
            />

            {selectedSolicitors.length < maxLimit && (
              <div className="p-4 rounded-xl bg-slate-100/80 border border-dashed border-slate-300 text-center text-xs text-slate-600 flex items-center justify-center gap-2">
                <span>You can compare {maxLimit - selectedSolicitors.length} more solicitor.</span>
                <Link to="/find-solicitor" className="text-brand-700 font-semibold hover:underline">
                  Find solicitors to add →
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default ComparePage;
