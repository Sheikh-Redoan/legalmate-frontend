import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { Solicitor } from '../../../types/solicitor.types';
import { useCompareStore } from '../../../stores/useCompareStore';

export interface SolicitorCardProps {
  solicitor: Solicitor;
  onEnquireClick?: (solicitor: Solicitor) => void;
}

// Multi-color Google 'G' icon
const GoogleGIcon = () => (
  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.17 0 9.99 0 12s.45 3.83 1.25 5.42l4.03-3.15z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
    />
  </svg>
);

// Precise star rating renderer
const RenderStars = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const isFull = starIndex <= Math.floor(rating);
        const isPartial = !isFull && starIndex === Math.ceil(rating);
        const percent = isPartial ? Math.round((rating % 1) * 100) : 0;

        return (
          <div key={starIndex} className="relative w-3.5 h-3.5 overflow-hidden">
            <svg
              className="w-3.5 h-3.5 text-slate-200 fill-slate-200"
              viewBox="0 0 24 24"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            {(isFull || isPartial) && (
              <div
                className="absolute top-0 left-0 h-full overflow-hidden"
                style={{ width: isFull ? '100%' : `${percent}%` }}
              >
                <svg
                  className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400"
                  viewBox="0 0 24 24"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const SolicitorCard: React.FC<SolicitorCardProps> = ({ solicitor, onEnquireClick }) => {
  const { isSelected, addSolicitor, removeSolicitor } = useCompareStore();
  const selected = isSelected(solicitor.id);

  const handleCompareToggle = () => {
    if (selected) {
      removeSolicitor(solicitor.id);
    } else {
      addSolicitor(solicitor);
    }
  };

  // Determine fees badges
  const hasFreeConsultation = solicitor.feeStructure.consultationType === 'free';
  const hasFixedFee = solicitor.feeStructure.customFees?.some((f) => f.feeType === 'fixed');
  const hasHourlyRate = Boolean(solicitor.feeStructure.hourlyRateFrom);

  // Pricing display calculation
  let priceDisplay: React.ReactNode = null;
  if (solicitor.id === 'sol-1') {
    priceDisplay = (
      <div>
        <span className="text-gray-800 text-sm font-semibold font-['Source_Sans_3',sans-serif]">From £650</span>
        <span className="text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif]"> + VAT · Uncontested divorce</span>
      </div>
    );
  } else if (solicitor.id === 'sol-2') {
    priceDisplay = (
      <div>
        <span className="text-gray-800 text-sm font-semibold font-['Source_Sans_3',sans-serif]">£185 / hour</span>
        <span className="text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif]"> + VAT · Standard hourly rate</span>
      </div>
    );
  } else if (solicitor.id === 'sol-3') {
    priceDisplay = (
      <div>
        <span className="text-gray-800 text-sm font-semibold font-['Source_Sans_3',sans-serif]">£450–£900</span>
        <span className="text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif]"> + VAT · Child arrangements advice package</span>
      </div>
    );
  } else if (solicitor.id === 'sol-4') {
    priceDisplay = (
      <span className="text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif]">
        Contact for fee information
      </span>
    );
  } else {
    // Generic fallback for any other solicitors
    priceDisplay = solicitor.feeStructure.customFees?.[0] ? (
      <div>
        <span className="text-gray-800 text-sm font-semibold font-['Source_Sans_3',sans-serif]">
          From £{solicitor.feeStructure.customFees[0].amount}
        </span>
        <span className="text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif]">
          {' '}
          + VAT · {solicitor.feeStructure.customFees[0].serviceName}
        </span>
      </div>
    ) : solicitor.feeStructure.hourlyRateFrom ? (
      <div>
        <span className="text-gray-800 text-sm font-semibold font-['Source_Sans_3',sans-serif]">
          £{solicitor.feeStructure.hourlyRateFrom} / hour
        </span>
        <span className="text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif]"> + VAT</span>
      </div>
    ) : (
      <span className="text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif]">
        Contact for fee information
      </span>
    );
  }

  return (
    <div className="w-full p-6 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition-all shadow-xs flex flex-col justify-start items-start">
      <div className="w-full flex flex-col lg:flex-row items-start gap-5">
        {/* Left Column: Avatar */}
        <div className="shrink-0">
          <img
            src={
              solicitor.avatarUrl ||
              `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
                solicitor.name
              )}&backgroundColor=020DA8&textColor=ffffff`
            }
            alt={solicitor.name}
            className="w-16 h-16 rounded-full object-cover shadow-[0px_0px_0px_1px_rgba(226,232,240,1.00)]"
            onError={(e) => {
              e.currentTarget.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
                solicitor.name
              )}&backgroundColor=020DA8&textColor=ffffff`;
            }}
          />
        </div>

        {/* Middle Column: Details */}
        <div className="flex-1 flex flex-col gap-2 min-w-0">
          {/* Name & Firm */}
          <div>
            <Link
              to={`/solicitors/${solicitor.slug || solicitor.id}`}
              className="text-sky-950 text-lg font-semibold font-['Lora',serif] leading-7 hover:text-[#020DA8] transition-colors block"
            >
              {solicitor.name}
            </Link>
            <p className="text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
              {solicitor.firmName}
            </p>
          </div>

          {/* SRA Verified Badge */}
          {solicitor.isSraVerified && (
            <div className="h-6 px-2 py-0.5 bg-emerald-50 rounded-md border border-emerald-200 inline-flex items-center gap-1 self-start">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-800" />
              <span className="text-emerald-800 text-xs font-semibold font-['Source_Sans_3',sans-serif] leading-5">
                SRA verified
              </span>
            </div>
          )}

          {/* Rating & Location Row */}
          <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-['Source_Sans_3',sans-serif]">
            {solicitor.rating > 0 ? (
              <div className="inline-flex items-center gap-1.5">
                <span className="text-gray-800 font-semibold">{solicitor.rating.toFixed(1)}</span>
                <RenderStars rating={solicitor.rating} />
                <span className="text-slate-500 font-normal">({solicitor.reviewCount} reviews)</span>
                <GoogleGIcon />
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 opacity-60">
                <GoogleGIcon />
                <span className="text-slate-500 font-normal text-sm">No Google rating yet</span>
              </div>
            )}

            <div className="inline-flex items-center gap-1.5 text-slate-500 text-sm font-normal">
              <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
              <span>
                {solicitor.location.addressLine1}, {solicitor.location.city} {solicitor.location.postcode}
              </span>
            </div>
          </div>

          {/* Practice Specialism Badges */}
          <div className="pt-2 flex flex-wrap items-center gap-1.5">
            {solicitor.specialisms.map((sp) => (
              <span
                key={sp}
                className="px-2 py-0.5 bg-slate-100 rounded-md border border-slate-200 text-slate-700 text-xs font-medium font-['Source_Sans_3',sans-serif]"
              >
                {sp}
              </span>
            ))}
          </div>

          {/* Bio Description */}
          <p className="text-slate-600 text-base font-normal font-['Source_Sans_3',sans-serif] leading-6 pt-1 max-w-2xl">
            {solicitor.bio}
          </p>

          {/* Note if incomplete */}
          {solicitor.id === 'sol-4' && (
            <p className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif] pt-1">
              Some profile details have not been provided yet.
            </p>
          )}
        </div>

        {/* Right Column: Fees & Action Buttons */}
        <div className="w-full lg:w-60 lg:border-l border-slate-200 lg:pl-5 flex flex-col justify-between gap-4 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0">
          <div className="flex flex-col gap-2">
            <span className="text-slate-500 text-xs font-medium font-['Source_Sans_3',sans-serif] uppercase tracking-tight">
              FEES
            </span>

            {/* Fee Badges */}
            <div className="flex flex-wrap items-center gap-1.5">
              {hasFreeConsultation && (
                <span className="px-2 py-0.5 bg-emerald-50 rounded-md border border-emerald-200 text-emerald-700 text-xs font-medium font-['Source_Sans_3',sans-serif]">
                  Free first consultation
                </span>
              )}
              {hasFixedFee && (
                <span className="px-2 py-0.5 bg-sky-950/5 rounded-md border border-sky-950/10 text-sky-950 text-xs font-medium font-['Source_Sans_3',sans-serif]">
                  Fixed fee
                </span>
              )}
              {hasHourlyRate && (
                <span className="px-2 py-0.5 bg-slate-100 rounded-md border border-slate-200 text-slate-700 text-xs font-medium font-['Source_Sans_3',sans-serif]">
                  Hourly rate
                </span>
              )}
            </div>

            {/* Price Text */}
            <div className="pt-1">{priceDisplay}</div>
          </div>

          {/* 3 Buttons Stacked */}
          <div className="flex flex-col gap-2 w-full">
            <Link
              to={`/solicitors/${solicitor.slug || solicitor.id}`}
              className="w-full h-11 px-4 bg-[#020DA8] hover:bg-blue-700 text-white text-base font-semibold font-['Source_Sans_3',sans-serif] rounded-lg shadow-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>View Profile</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>

            <button
              type="button"
              onClick={() => onEnquireClick?.(solicitor)}
              className="w-full h-11 px-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center text-sky-950 text-base font-semibold font-['Source_Sans_3',sans-serif] transition-colors cursor-pointer"
            >
              Contact
            </button>

            <button
              type="button"
              onClick={handleCompareToggle}
              className={`w-full h-11 px-3.5 bg-white hover:bg-slate-50 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
                selected
                  ? 'border border-sky-950 text-sky-950'
                  : 'border border-slate-200 hover:border-slate-300 text-sky-950'
              }`}
            >
              {selected ? (
                <>
                  <div className="w-4 h-4 bg-sky-950 rounded-sm flex items-center justify-center">
                    <Check className="w-3 h-3 text-white stroke-[3]" />
                  </div>
                  <span className="text-sky-950 text-sm font-semibold font-['Source_Sans_3',sans-serif]">
                    Selected
                  </span>
                </>
              ) : (
                <>
                  <div className="w-4 h-4 rounded-sm border border-slate-300" />
                  <span className="text-sky-950 text-sm font-semibold font-['Source_Sans_3',sans-serif]">
                    Compare
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
