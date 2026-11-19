import React from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, Video, CheckCircle2, Star, ShieldCheck } from 'lucide-react';
import { Solicitor } from '../../../types/solicitor.types';
import { Avatar } from '../../../components/ui/Avatar';
import { SraVerifiedBadge } from '../../../components/domain/SraVerifiedBadge';
import { FeeBadge } from '../../../components/domain/FeeBadge';
import { GoogleReviewBadge } from '../../../components/domain/GoogleReviewBadge';
import { Button } from '../../../components/ui/Button';
import { CompareRow } from './CompareRow';
import { formatCurrency } from '../../../utils/formatters';

export interface CompareMatrixTableProps {
  solicitors: Solicitor[];
  onRemove: (id: string) => void;
}

export const CompareMatrixTable: React.FC<CompareMatrixTableProps> = ({ solicitors, onRemove }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse divide-y divide-slate-200">
          {/* Header Row: Solicitor cards with action */}
          <thead>
            <tr className="divide-x divide-slate-200 bg-slate-50/80">
              <th className="p-4 sm:p-6 w-44 sm:w-56 text-xs uppercase tracking-wider text-slate-600 font-bold align-bottom">
                Comparison Attributes
              </th>
              {solicitors.map((s) => (
                <th key={s.id} className="p-4 sm:p-6 min-w-[240px] sm:min-w-[280px] align-top bg-white">
                  <div className="relative flex flex-col justify-between h-full space-y-3">
                    <button
                      onClick={() => onRemove(s.id)}
                      className="absolute -top-2 -right-2 p-1.5 rounded-full text-slate-400 hover:text-red-600 hover:bg-slate-100 transition-colors"
                      title="Remove from comparison"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-3">
                      <Avatar
                        name={s.name}
                        initials={s.avatarInitials}
                        src={s.avatarUrl}
                        size="md"
                      />
                      <div>
                        <Link
                          to={`/solicitor/${s.slug}`}
                          className="font-bold text-sm sm:text-base text-slate-900 hover:text-brand-700 font-serif line-clamp-1"
                        >
                          {s.name}
                        </Link>
                        <p className="text-xs text-slate-500 line-clamp-1">{s.firmName}</p>
                      </div>
                    </div>

                    <div>
                      <Link to={`/solicitor/${s.slug}#enquiry`}>
                        <Button variant="primary" size="sm" className="w-full" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                          Enquire Now
                        </Button>
                      </Link>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200 text-xs">
            {/* Regulation & SRA */}
            <CompareRow
              label="SRA Regulatory Status"
              sublabel="Independently verified roll"
              values={solicitors.map((s) => (
                <div key={s.id} className="space-y-1">
                  <SraVerifiedBadge sraNumber={s.sraNumber} size="sm" />
                  <p className="text-[11px] text-slate-500 font-mono">SRA #{s.sraNumber}</p>
                </div>
              ))}
            />

            {/* Google Reviews */}
            <CompareRow
              label="Google Reviews Rating"
              sublabel="Client verified satisfaction"
              values={solicitors.map((s) => (
                <GoogleReviewBadge
                  key={s.id}
                  rating={s.rating}
                  reviewCount={s.reviewCount}
                  size="sm"
                />
              ))}
            />

            {/* Consultation */}
            <CompareRow
              label="Initial Consultation"
              sublabel="Duration & pricing"
              highlight
              values={solicitors.map((s) => (
                <div key={s.id} className="space-y-1">
                  {s.feeStructure.consultationType === 'free' ? (
                    <FeeBadge type="free_consultation" label={`Free (${s.feeStructure.consultationDurationMinutes} mins)`} />
                  ) : (
                    <span className="font-bold text-slate-900">
                      {formatCurrency(s.feeStructure.consultationFee)} ({s.feeStructure.consultationDurationMinutes} mins)
                    </span>
                  )}
                </div>
              ))}
            />

            {/* Hourly Rate */}
            <CompareRow
              label="Standard Hourly Rate"
              sublabel="Excluding VAT"
              highlight
              values={solicitors.map((s) => (
                <div key={s.id}>
                  <span className="font-bold text-slate-900 text-sm">
                    £{s.feeStructure.hourlyRateFrom || '—'}
                    {s.feeStructure.hourlyRateTo ? ` - £${s.feeStructure.hourlyRateTo}` : ''}
                  </span>
                  <span className="text-[10px] text-slate-500 block">+ VAT</span>
                </div>
              ))}
            />

            {/* Fixed Fees Published */}
            <CompareRow
              label="Sample Fixed Fees"
              sublabel="Published transparent costs"
              values={solicitors.map((s) => (
                <div key={s.id} className="space-y-1.5">
                  {s.feeStructure.customFees.slice(0, 2).map((cf) => (
                    <div key={cf.id} className="p-1.5 bg-slate-50 rounded border border-slate-200">
                      <p className="font-medium text-slate-800 text-[11px]">{cf.serviceName}</p>
                      <p className="font-bold text-slate-900 text-xs">
                        {formatCurrency(cf.amount, { vatIncluded: cf.vatIncluded, showVatNote: true })}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            />

            {/* Experience */}
            <CompareRow
              label="Years Experience"
              sublabel="Post-qualification experience"
              values={solicitors.map((s) => (
                <span key={s.id} className="font-semibold text-slate-900">
                  {s.yearsExperience} Years Qualified
                </span>
              ))}
            />

            {/* Location & Office */}
            <CompareRow
              label="Office Location"
              sublabel="Physical address & city"
              values={solicitors.map((s) => (
                <div key={s.id} className="space-y-0.5">
                  <p className="font-semibold text-slate-900">{s.location.city}</p>
                  <p className="text-slate-500 font-mono text-[11px]">{s.location.postcode}</p>
                </div>
              ))}
            />

            {/* Video Consultation */}
            <CompareRow
              label="Video Appointments"
              sublabel="Remote Zoom/Teams availability"
              values={solicitors.map((s) => (
                <span key={s.id} className="inline-flex items-center gap-1 font-medium text-slate-800">
                  {s.videoConsultationAvailable ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Available</span>
                    </>
                  ) : (
                    <span className="text-slate-400">In-person only</span>
                  )}
                </span>
              ))}
            />

            {/* Response Time */}
            <CompareRow
              label="Average Response Speed"
              sublabel="Enquiry turnaround speed"
              values={solicitors.map((s) => (
                <span key={s.id} className="font-semibold text-emerald-700">
                  {s.averageResponseTime} ({s.responseRatePercent}% rate)
                </span>
              ))}
            />

            {/* Languages */}
            <CompareRow
              label="Languages Spoken"
              sublabel="Fluency for consultations"
              values={solicitors.map((s) => (
                <span key={s.id} className="text-slate-700">
                  {s.languages.join(', ')}
                </span>
              ))}
            />
          </tbody>
        </table>
      </div>
    </div>
  );
};
