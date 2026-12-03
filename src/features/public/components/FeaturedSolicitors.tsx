import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Check,
  Clock,
  FileCheck2,
  ShieldCheck,
} from 'lucide-react';
import { useCompareStore } from '../../../stores/useCompareStore';
import { Solicitor } from '../../../types/solicitor.types';
import { HomepageSolicitor } from '../../../types/homepage.types';
import { Skeleton } from '../../../components/ui/Skeleton';

interface FeaturedSolicitorsProps {
  solicitors?: HomepageSolicitor[];
  isLoading?: boolean;
}

// Multi-color Google 'G' icon matching reference design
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

// Precise star rating renderer with partial star fill support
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

const getFallbackAvatar = (name: string) =>
  `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
    name
  )}&backgroundColor=020DA8&textColor=ffffff`;

const toCompareSolicitor = (solicitor: HomepageSolicitor): Solicitor => {
  const idStr = String(solicitor.id);
  const initials = solicitor.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return {
    id: idStr,
    slug: idStr,
    name: solicitor.name,
    title: solicitor.job_title,
    firmName: solicitor.firm_name,
    sraNumber: '',
    isSraVerified: solicitor.is_verified,
    avatarInitials: initials,
    avatarUrl: solicitor.avatar || undefined,
    bio: `${solicitor.name} is a ${solicitor.job_title} at ${solicitor.firm_name}.`,
    yearsExperience: 0,
    location: {
      addressLine1: solicitor.location,
      city: solicitor.city,
      postcode: '',
      latitude: 0,
      longitude: 0,
    },
    practiceAreas: solicitor.practice_areas.map((pa) => pa.name),
    specialisms: solicitor.practice_areas.map((pa) => pa.name),
    languages: ['English'],
    rating: solicitor.google_rating,
    reviewCount: solicitor.google_reviews_count,
    responseRatePercent: 98,
    averageResponseTime: 'Within 2 hours',
    phone: '',
    email: '',
    acceptingNewClients: true,
    videoConsultationAvailable: true,
    feeStructure: {
      consultationType: solicitor.offers_free_consultation ? 'free' : 'paid',
      consultationFee: solicitor.consultation_fee,
      hourlyRateFrom: solicitor.hourly_rate,
      legalAidAvailable: false,
      noWinNoFeeAvailable: false,
      customFees: [],
    },
    reviews: [],
  };
};

export const FeaturedSolicitors: React.FC<FeaturedSolicitorsProps> = ({
  solicitors = [],
  isLoading = false,
}) => {
  const { addSolicitor, removeSolicitor, isSelected } = useCompareStore();

  const toggleCompare = (solicitor: HomepageSolicitor) => {
    const idStr = String(solicitor.id);
    if (isSelected(idStr)) {
      removeSolicitor(idStr);
    } else {
      addSolicitor(toCompareSolicitor(solicitor));
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl border border-slate-200/90 p-5 flex flex-col justify-between min-h-[420px]"
          >
            <div>
              <div className="flex items-start gap-4">
                <Skeleton className="w-14 h-14 rounded-full shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
              <div className="pt-4 flex gap-2">
                <Skeleton className="h-5 w-24 rounded-md" />
                <Skeleton className="h-5 w-20 rounded-md" />
              </div>
              <Skeleton className="h-4 w-2/3 mt-4" />
              <div className="pt-4 mt-4 border-t border-slate-200 space-y-2">
                <Skeleton className="h-5 w-32 rounded-md" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
            <div className="pt-4 space-y-2">
              <Skeleton className="h-11 w-full rounded-lg" />
              <div className="flex gap-2">
                <Skeleton className="h-11 flex-1 rounded-lg" />
                <Skeleton className="h-11 flex-1 rounded-lg" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {solicitors.map((solicitor) => {
        const idStr = String(solicitor.id);
        const selected = isSelected(idStr);
        const avatarSrc = solicitor.avatar || getFallbackAvatar(solicitor.name);

        return (
          <div
            key={solicitor.id}
            className="bg-white rounded-xl border border-slate-200/90 p-5 flex flex-col justify-between hover:border-slate-300 hover:shadow-[0_12px_24px_rgba(0,0,0,0.06)] transition-all duration-200 min-h-[420px]"
          >
            {/* Top Solicitor Profile Info */}
            <div className="flex flex-col">
              {/* Avatar + Name + Rating */}
              <div className="flex items-start gap-4">
                <img
                  src={avatarSrc}
                  alt={solicitor.name}
                  className="w-14 h-14 rounded-full object-cover shadow-[0px_0px_0px_1px_rgba(226,232,240,1.00)] shrink-0"
                  onError={(e) => {
                    e.currentTarget.src = getFallbackAvatar(solicitor.name);
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sky-950 text-base font-semibold font-['Lora',serif] truncate leading-tight">
                      {solicitor.name}
                    </h3>
                    {solicitor.is_verified && (
                      <ShieldCheck
                        className="w-4 h-4 text-[#020DA8] shrink-0"
                        aria-label="SRA Verified"
                      />
                    )}
                  </div>
                  <p className="text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif] truncate pt-0.5">
                    {solicitor.firm_name}
                  </p>
                  <p className="text-slate-400 text-xs font-normal font-['Source_Sans_3',sans-serif] truncate">
                    {solicitor.job_title}
                  </p>
                  {/* Rating with Stars, Count and Google G */}
                  {solicitor.show_google_rating && (
                    <div className="pt-1.5 flex items-center gap-1.5 flex-wrap">
                      <span className="text-gray-800 text-sm font-semibold font-['Source_Sans_3',sans-serif]">
                        {solicitor.google_rating.toFixed(1)}
                      </span>
                      <RenderStars rating={solicitor.google_rating} />
                      <span className="text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif]">
                        ({solicitor.google_reviews_count})
                      </span>
                      <GoogleGIcon />
                    </div>
                  )}
                </div>
              </div>

              {/* Practice Area Badges */}
              <div className="pt-4 flex flex-wrap items-center gap-1.5">
                {solicitor.practice_areas.map((pa) => (
                  <span
                    key={pa.id}
                    className="px-2 py-0.5 bg-slate-100 rounded-md border border-slate-200 text-slate-700 text-xs font-medium font-['Source_Sans_3',sans-serif]"
                  >
                    {pa.name}
                  </span>
                ))}
              </div>

              {/* Location Pin */}
              <div className="pt-3 flex items-center gap-1.5 text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif]">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
                <span className="truncate">{solicitor.location || solicitor.city}</span>
              </div>

              {/* Pricing & Fee Transparency Row */}
              <div className="pt-3 border-t border-slate-200 mt-3 flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {solicitor.offers_free_consultation && (
                    <span className="px-2 py-0.5 bg-emerald-50 rounded-md border border-emerald-200 text-emerald-700 text-xs font-medium font-['Source_Sans_3',sans-serif] flex items-center gap-1">
                      <FileCheck2 className="w-3 h-3 text-emerald-700 shrink-0" />
                      <span>Free first consultation</span>
                    </span>
                  )}
                  {solicitor.hourly_rate > 0 && (
                    <span className="px-2 py-0.5 bg-slate-100 rounded-md border border-slate-200 text-slate-700 text-xs font-medium font-['Source_Sans_3',sans-serif] flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-700 shrink-0" />
                      <span>Hourly rate</span>
                    </span>
                  )}
                </div>

                <div className="text-sm pt-0.5 leading-snug">
                  <span className="text-gray-800 font-semibold font-['Source_Sans_3',sans-serif]">
                    {solicitor.fee_description}
                  </span>
                  {!solicitor.offers_free_consultation && solicitor.consultation_fee > 0 && (
                    <span className="block text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif] pt-0.5">
                      Initial consultation: £{solicitor.consultation_fee}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Action Buttons */}
            <div className="pt-4 flex flex-col gap-2">
              {/* Primary View Profile Button */}
              <Link
                to={`/solicitors/${solicitor.id}`}
                className="w-full h-11 px-4 bg-[#020DA8] hover:bg-blue-700 active:scale-[0.99] text-white text-base font-semibold font-['Source_Sans_3',sans-serif] rounded-lg flex items-center justify-center transition-colors cursor-pointer shadow-sm"
              >
                View Profile
              </Link>

              {/* Secondary Buttons Row: Contact + Compare/Selected */}
              <div className="flex items-center gap-2">
                <Link
                  to={`/solicitors/${solicitor.id}#enquiry`}
                  className="flex-1 h-11 px-3.5 bg-white hover:bg-slate-50 border border-slate-200 active:scale-[0.99] rounded-lg flex items-center justify-center text-sky-950 text-sm font-semibold font-['Source_Sans_3',sans-serif] transition-colors cursor-pointer"
                >
                  Contact
                </Link>

                <button
                  type="button"
                  onClick={() => toggleCompare(solicitor)}
                  className={`flex-1 h-11 px-3.5 bg-white hover:bg-slate-50 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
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
        );
      })}
    </div>
  );
};
