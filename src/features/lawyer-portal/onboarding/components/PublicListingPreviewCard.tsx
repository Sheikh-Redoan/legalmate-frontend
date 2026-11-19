import React from 'react';
import { MapPin, Star, CheckCircle, Phone } from 'lucide-react';
import type { OnboardingFormData } from '../store/useOnboardingStore';

interface PublicListingPreviewCardProps {
  data: OnboardingFormData;
}

export const PublicListingPreviewCard: React.FC<PublicListingPreviewCardProps> = ({ data }) => {
  const name = [data.firstName, data.lastName].filter(Boolean).join(' ') || 'Your Name';
  const firm = data.firmName || 'Your Firm';
  const city = data.city || 'Your City';
  const areas = data.practiceAreas.slice(0, 3);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm max-w-sm">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="flex-shrink-0">
          {data.photoUrl ? (
            <img src={data.photoUrl} alt={name} className="w-14 h-14 rounded-full object-cover" />
          ) : (
            <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
              {name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-900 truncate">{name}</h3>
            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs px-2 py-0.5 rounded-full font-medium">
              <CheckCircle className="w-3 h-3" /> SRA
            </span>
          </div>
          <p className="text-sm text-gray-500 truncate">{firm}</p>
          <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
            <MapPin className="w-3 h-3" />
            {city}
          </div>
        </div>
      </div>

      {areas.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {areas.map((a) => (
            <span key={a} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{a}</span>
          ))}
        </div>
      )}

      {data.freeConsultation && (
        <div className="mt-3 flex items-center gap-1.5 text-xs text-green-700 font-medium">
          <Phone className="w-3.5 h-3.5" />
          Free consultation available
        </div>
      )}

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-1">
          {[1,2,3,4,5].map((s) => (
            <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          ))}
          <span className="text-xs text-gray-500 ml-1">New listing</span>
        </div>
        <button className="text-xs bg-blue-700 text-white px-3 py-1.5 rounded-lg font-medium hover:bg-blue-800 transition-colors">
          Enquire
        </button>
      </div>
    </div>
  );
};
