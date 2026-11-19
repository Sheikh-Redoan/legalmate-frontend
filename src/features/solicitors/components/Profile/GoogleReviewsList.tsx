import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Solicitor } from '../../../../types/solicitor.types';

// Multi-color Google 'G' icon
const GoogleGIcon = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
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

const RenderStars = ({ rating, size = 'w-3.5 h-3.5' }: { rating: number; size?: string }) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const isFull = starIndex <= Math.floor(rating);
        return (
          <div key={starIndex} className={`${size} relative overflow-hidden`}>
            <svg
              className={`${size} ${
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

export const GoogleReviewsList: React.FC<{ solicitor: Solicitor }> = ({ solicitor }) => {
  const reviews =
    solicitor.reviews && solicitor.reviews.length > 0
      ? solicitor.reviews
      : [
          {
            id: 'rev-1',
            authorName: 'Demo reviewer A.',
            rating: 5,
            relativeTime: '2 months ago · via Google',
            text: 'Explained every step clearly and kept us updated throughout. We always knew what would happen next.',
          },
          {
            id: 'rev-2',
            authorName: 'Demo reviewer B.',
            rating: 5,
            relativeTime: '4 months ago · via Google',
            text: 'Very approachable and honest about costs from the outset.',
          },
          {
            id: 'rev-3',
            authorName: 'Demo reviewer C.',
            rating: 4,
            relativeTime: '6 months ago · via Google',
            text: 'Helpful advice. Responses were occasionally slower during busy periods, but the outcome was good.',
          },
        ];

  return (
    <div className="w-full p-6 sm:p-8 bg-white rounded-xl border border-slate-200 flex flex-col justify-start items-start">
      {/* Header */}
      <div className="w-full flex justify-between items-center">
        <h2 className="text-sky-950 text-xl font-bold font-['Lora',serif] leading-7">
          Client Reviews
        </h2>
        <div className="flex items-center gap-1.5 text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif]">
          <div className="w-3 h-3 rounded-xs border border-neutral-400 bg-white" />
          <span>Preview: no review data</span>
        </div>
      </div>

      {/* Aggregate Rating Banner */}
      <div className="w-full pt-5">
        <div className="w-full p-5 bg-slate-50 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <span className="text-sky-950 text-5xl font-extrabold font-['Source_Sans_3',sans-serif] leading-none">
              {solicitor.rating.toFixed(1)}
            </span>
            <div className="flex flex-col">
              <RenderStars rating={solicitor.rating} size="w-5 h-5" />
              <span className="text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif] pt-1">
                Based on {solicitor.reviewCount} Google reviews
              </span>
            </div>
          </div>

          <div className="px-2.5 py-1.5 bg-white rounded-md border border-slate-200 flex items-center gap-1.5 shadow-2xs">
            <GoogleGIcon />
            <span className="text-slate-600 text-xs font-medium font-['Source_Sans_3',sans-serif]">
              Reviews from Google
            </span>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="w-full pt-5 divide-y divide-slate-200">
        {reviews.map((rev) => (
          <div key={rev.id} className="py-5 first:pt-2 flex flex-col gap-3">
            <div className="w-full flex items-center justify-between">
              {/* Author info */}
              <div className="flex items-center gap-3">
                <div className="size-9 bg-slate-200 rounded-full flex items-center justify-center font-semibold text-sm text-slate-600 font-['Source_Sans_3',sans-serif]">
                  {rev.authorName ? rev.authorName.charAt(0) : 'D'}
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-800 text-sm font-semibold font-['Source_Sans_3',sans-serif]">
                    {rev.authorName}
                  </span>
                  <span className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif]">
                    {rev.relativeTime}
                  </span>
                </div>
              </div>

              {/* Star rating */}
              <RenderStars rating={rev.rating} size="w-3.5 h-3.5" />
            </div>

            {/* Review text */}
            <p className="text-slate-700 text-base font-normal font-['Source_Sans_3',sans-serif] leading-6">
              {rev.text}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom Footer */}
      <div className="w-full pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif]">
          Third-party reviews shown as provided by Google. Legal Mate does not edit review content.
        </p>

        <a
          href={
            solicitor.googlePlaceId
              ? `https://search.google.com/local/reviews?placeid=${solicitor.googlePlaceId}`
              : `https://www.google.com/search?q=${encodeURIComponent(
                  `${solicitor.firmName} ${solicitor.location.city} reviews`
                )}`
          }
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-950 text-xs font-medium font-['Source_Sans_3',sans-serif] hover:underline flex items-center gap-1 shrink-0"
        >
          <span>See all on Google</span>
          <ExternalLink className="w-3 h-3 text-sky-950" />
        </a>
      </div>
    </div>
  );
};
