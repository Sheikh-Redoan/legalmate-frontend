import React from 'react';
import { MapPin, Globe, Check, Plus, ShieldCheck } from 'lucide-react';
import { Solicitor } from '../../../../types/solicitor.types';
import { useCompareStore } from '../../../../stores/useCompareStore';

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

const RenderStars = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const isFull = starIndex <= Math.floor(rating);
        return (
          <div key={starIndex} className="size-3.5 relative overflow-hidden">
            <svg
              className={`w-3.5 h-3.5 ${
                isFull ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300 fill-slate-300'
              }`}
              viewBox="0 0 24 24"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
        );
      })}
    </div>
  );
};

export const ProfileHeader: React.FC<{ solicitor: Solicitor }> = ({ solicitor }) => {
  const { isSelected, addSolicitor, removeSolicitor } = useCompareStore();
  const compared = isSelected(solicitor.id);

  const handleCompare = () => {
    if (compared) {
      removeSolicitor(solicitor.id);
    } else {
      addSolicitor(solicitor);
    }
  };

  return (
    <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2">
      {/* Left side: Avatar + Info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <img
          src={
            solicitor.avatarUrl ||
            `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
              solicitor.name
            )}&backgroundColor=020DA8&textColor=ffffff`
          }
          alt={solicitor.name}
          className="size-28 rounded-full object-cover shadow-[0px_0px_0px_1px_rgba(226,232,240,1.00)] shrink-0"
        />

        <div className="flex flex-col justify-start items-start">
          <h1 className="text-sky-950 text-3xl sm:text-4xl font-bold font-['Source_Sans_3',sans-serif] leading-tight sm:leading-[54px]">
            {solicitor.name}
          </h1>
          <p className="text-slate-600 text-lg font-normal font-['Source_Sans_3',sans-serif] leading-7">
            {solicitor.firmName}
          </p>

          {/* Meta Information Row */}
          <div className="pt-2 sm:pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-['Source_Sans_3',sans-serif]">
            {/* Reviews */}
            <div className="flex items-center gap-1.5">
              <span className="text-gray-800 font-semibold">{solicitor.rating.toFixed(1)}</span>
              <RenderStars rating={solicitor.rating} />
              <span className="text-slate-500 font-normal">({solicitor.reviewCount} reviews)</span>
              <GoogleGIcon />
            </div>

            {/* Location */}
            <div className="flex items-center gap-1.5 text-slate-500 font-normal">
              <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
              <span>
                {solicitor.location.addressLine1.replace('Demo address, ', '') || solicitor.location.addressLine1},{' '}
                {solicitor.location.city}
              </span>
            </div>

            {/* SRA Regulatory info */}
            <div className="flex items-center gap-1.5 text-slate-500 font-normal">
              <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0" />
              <span>
                Regulatory ID supplied: {solicitor.sraNumber || 'Demo-SRA-000001'}
              </span>
            </div>
          </div>

          {/* Practice Area Tags */}
          <div className="pt-3.5 flex flex-wrap items-center gap-1.5">
            {solicitor.practiceAreas.map((pa) => (
              <div
                key={pa}
                className="px-2 py-0.5 bg-sky-950/5 rounded-md border border-sky-950/10 flex items-center"
              >
                <span className="text-sky-950 text-xs font-medium font-['Source_Sans_3',sans-serif] leading-4">
                  {pa}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Controls */}
      <div className="w-full sm:w-56 shrink-0 flex flex-col gap-2">
        <button
          type="button"
          onClick={handleCompare}
          className={`w-full h-11 px-3.5 rounded-lg border transition-colors flex items-center justify-center gap-2 cursor-pointer ${
            compared
              ? 'bg-sky-950 text-white border-sky-950'
              : 'bg-white hover:bg-slate-50 border-slate-200 text-sky-950'
          }`}
        >
          <div
            className={`w-4 h-4 rounded-xs border flex items-center justify-center ${
              compared ? 'border-white bg-white text-sky-950' : 'border-slate-300'
            }`}
          >
            {compared ? (
              <Check className="w-3 h-3 stroke-[3]" />
            ) : (
              <Plus className="w-3 h-3 text-slate-500" />
            )}
          </div>
          <span className="text-sm font-semibold font-['Source_Sans_3',sans-serif]">
            {compared ? 'Selected' : 'Compare'}
          </span>
        </button>

        {solicitor.websiteUrl && (
          <a
            href={solicitor.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-11 rounded-lg border border-transparent hover:bg-slate-100/70 inline-flex justify-center items-center gap-2 text-sky-950 text-sm font-semibold font-['Source_Sans_3',sans-serif] transition-colors"
          >
            <Globe className="w-4 h-4 text-sky-950" />
            <span>Visit website</span>
          </a>
        )}
      </div>
    </div>
  );
};
