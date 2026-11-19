import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PracticeArea } from '../../../types/practiceArea.types';

export const PracticeAreaGroupCard: React.FC<{ area: PracticeArea }> = ({ area }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-7 flex flex-col justify-between hover:border-slate-300 transition-all">
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="text-xl font-bold font-serif text-slate-900">
            {area.name}
          </h3>
          {area.averageHourlyRate && (
            <span className="text-xs font-semibold text-slate-500 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200">
              Avg. ~£{area.averageHourlyRate}/hr
            </span>
          )}
        </div>

        <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
          {area.description}
        </p>

        {/* Subcategories */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Common Legal Matters
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-700">
            {area.subcategories.map((sub, i) => (
              <li key={i} className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{sub}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100">
        <Link
          to={`/find-solicitor?practice=${encodeURIComponent(area.name)}`}
          className="inline-flex items-center gap-2 text-xs font-bold text-brand-700 hover:text-brand-800 transition-colors"
        >
          <span>Find {area.name} Solicitors</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
