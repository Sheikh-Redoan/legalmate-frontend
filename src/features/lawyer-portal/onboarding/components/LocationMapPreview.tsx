import React from 'react';
import { MapPin } from 'lucide-react';

interface LocationMapPreviewProps {
  postcode: string;
  city: string;
}

export const LocationMapPreview: React.FC<LocationMapPreviewProps> = ({ postcode, city }) => {
  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 bg-gradient-to-br from-blue-50 to-blue-100 h-40 flex flex-col items-center justify-center gap-2">
      <div className="bg-white rounded-full p-2 shadow-sm">
        <MapPin className="w-6 h-6 text-blue-700" />
      </div>
      {postcode ? (
        <div className="text-center">
          <p className="text-sm font-semibold text-gray-900">{city || 'Your City'}</p>
          <p className="text-xs text-gray-500">{postcode}</p>
        </div>
      ) : (
        <p className="text-sm text-gray-400">Enter a postcode to preview location</p>
      )}
      <p className="text-[10px] text-gray-400 mt-1">Map shown after listing is published</p>
    </div>
  );
};
