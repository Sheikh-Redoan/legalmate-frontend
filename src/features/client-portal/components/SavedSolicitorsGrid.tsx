import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ArrowRight } from 'lucide-react';
import { Solicitor } from '../../../types/solicitor.types';
import { Avatar } from '@/components/ui/Avatar';
import { RatingStars } from '@/components/ui/RatingStars';
import { MapPin } from 'lucide-react';
import { formatCurrency } from '@/utils/formatters';
import { Button } from '../../../components/ui/Button';

export interface SavedSolicitorsGridProps {
  solicitors: Solicitor[];
}

export const SavedSolicitorsGrid: React.FC<SavedSolicitorsGridProps> = ({ solicitors }) => {
  if (solicitors.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-card">
        <Bookmark className="w-10 h-10 text-slate-300 mx-auto mb-3" />
        <h3 className="text-base font-bold font-serif text-slate-900">No Shortlisted Solicitors Yet</h3>
        <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto mb-5 leading-relaxed">
          While searching our directory, bookmark verified practitioners to compare them later or request
          fixed fee quotes.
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
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {solicitors.map((s) => (
        <article
          key={s.id}
          className="rounded-xl border border-slate-300 bg-white p-5 flex flex-col gap-4 text-sm"
        >
          <div className="flex gap-3">
            <Avatar size="lg" name={s.name} src={s.avatarUrl} />
            <div>
              <h3 className="font-semibold font-serif text-base">{s.name}</h3>
              <p className="text-slate-500">{s.firmName}</p>
              {s.showGoogleRating !== false && s.reviewCount > 0 && (
                <RatingStars size="sm" rating={s.rating} reviewCount={s.reviewCount} />
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-1">
            {s.practiceAreas.map((area) => (
              <span key={area} className="rounded border bg-slate-50 px-2 py-0.5 text-xs">
                {area}
              </span>
            ))}
          </div>
          <p className="text-slate-500">
            <MapPin className="inline size-4" /> {s.location.addressLine1 || s.location.city}
          </p>
          <div className="border-t pt-3 space-y-2">
            <div className="flex flex-wrap gap-1">
              {[
                s.feeStructure.consultationType === 'free' && 'Free first consultation',
                s.feeStructure.customFees.some((f) => f.feeType === 'fixed') && 'Fixed fee',
                s.feeStructure.hourlyRateFrom != null && 'Hourly rate',
              ]
                .filter(Boolean)
                .map((label) => (
                  <span key={String(label)} className="text-xs rounded border px-2 py-0.5">
                    {label}
                  </span>
                ))}
            </div>
            <p>
              {s.feeDescription ||
                (s.feeStructure.customFees[0]
                  ? `${formatCurrency(s.feeStructure.customFees[0].amount, { showVatNote: true, vatIncluded: s.feeStructure.customFees[0].vatIncluded })} · ${s.feeStructure.customFees[0].serviceName}`
                  : s.feeStructure.hourlyRateFrom != null
                    ? `${formatCurrency(s.feeStructure.hourlyRateFrom)} per hour`
                    : 'Contact for fee information')}
            </p>
          </div>
          <div className="mt-auto text-center">
            <Link
              to={`/solicitors/${s.slug || s.id}`}
              className="block bg-legalBlue rounded-lg py-2.5 font-semibold text-white"
            >
              View Profile
            </Link>
            <p className="mt-2 border rounded-lg p-2 text-xs text-slate-500">
              Removal from saved is unavailable
            </p>
          </div>
        </article>
      ))}
    </div>
  );
};
