import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Solicitor } from '../../../../types/solicitor.types';

export const LocationMapCard: React.FC<{ solicitor: Solicitor }> = ({ solicitor }) => {
  const address = `${solicitor.location.addressLine1}, ${solicitor.location.city} ${solicitor.location.postcode}`;
  const phone = solicitor.phone || '0161 000 0001';
  const email = solicitor.email || 'enquiries@coleashby.example';

  return (
    <div className="w-full p-6 sm:p-8 bg-white rounded-xl border border-slate-200 flex flex-col justify-start items-start">
      <h2 className="text-sky-950 text-xl font-bold font-['Lora',serif] leading-7">
        Location
      </h2>

      <div className="w-full pt-5 flex flex-col md:flex-row items-stretch justify-between gap-6">
        {/* Left Information List */}
        <div className="flex-1 flex flex-col gap-4 font-['Source_Sans_3',sans-serif]">
          {/* Office */}
          <div>
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider block">
              Office
            </span>
            <p className="text-gray-800 text-base font-normal pt-1">
              {address}
            </p>
          </div>

          {/* Service Area */}
          <div>
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider block">
              Service area
            </span>
            <p className="text-gray-800 text-base font-normal pt-1">
              {solicitor.location.city} and surrounding areas · Video appointments
            </p>
          </div>

          {/* Phone */}
          <div>
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider block">
              Phone
            </span>
            <div className="flex items-center gap-2 pt-1">
              <Phone className="w-4 h-4 text-slate-500 shrink-0" />
              <span className="text-gray-800 text-base font-normal">
                {phone}
              </span>
            </div>
          </div>

          {/* Email */}
          <div>
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider block">
              Email
            </span>
            <div className="flex items-center gap-2 pt-1">
              <Mail className="w-4 h-4 text-slate-500 shrink-0" />
              <span className="text-gray-800 text-base font-normal">
                {email}
              </span>
            </div>
          </div>
        </div>

        {/* Right Stylized Map Preview */}
        <div className="w-full md:w-[360px] lg:w-[380px] h-56 relative bg-slate-100 rounded-xl border border-slate-200 overflow-hidden shrink-0">
          {/* Stylized geometric roads and land areas */}
          <div className="absolute inset-0 bg-[#f1f5f9]">
            {/* Secondary roads and parcels */}
            <div className="w-full h-8 top-[110px] absolute bg-slate-200/90" />
            <div className="w-10 h-full left-[130px] top-0 absolute bg-white shadow-xs" />
            <div className="w-full h-7 top-[60px] absolute bg-white shadow-xs" />
            <div className="w-20 h-full left-[200px] top-0 absolute bg-white shadow-xs" />
            <div className="w-full h-4 top-[160px] absolute bg-white/80" />

            {/* Land blocks */}
            <div className="w-40 h-20 left-[90px] top-[45px] absolute bg-sky-950/5 border border-sky-950/10 rounded-xs" />
            <div className="w-16 h-7 left-[35px] top-[25px] absolute bg-slate-200 rounded-xs" />
            <div className="w-16 h-8 left-[250px] top-[25px] absolute bg-slate-200 rounded-xs" />
            <div className="w-14 h-7 left-[55px] top-[165px] absolute bg-slate-200 rounded-xs" />
            <div className="w-14 h-10 left-[280px] top-[140px] absolute bg-slate-200 rounded-xs" />
          </div>

          {/* Location Pin */}
          <div className="absolute left-[165px] top-[75px] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
            <div className="w-7 h-7 bg-sky-950 rounded-full border-2 border-white shadow-md flex items-center justify-center text-white text-xs font-bold font-['Source_Sans_3',sans-serif]">
              1
            </div>
            <div className="w-1.5 h-1.5 bg-sky-950 rotate-45 -mt-1" />
          </div>

          {/* Map Preview Legend */}
          <div className="absolute left-2.5 bottom-2.5 z-10 px-2.5 py-1 bg-white/95 backdrop-blur-xs rounded-md shadow-xs border border-slate-200/80">
            <span className="text-slate-500 text-xs font-medium font-['Source_Sans_3',sans-serif]">
              Approximate office area · Map preview (demo)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
