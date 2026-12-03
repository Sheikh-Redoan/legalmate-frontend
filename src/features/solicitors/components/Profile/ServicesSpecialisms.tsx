import React from 'react';
import { Users } from 'lucide-react';
import { Solicitor } from '../../../../types/solicitor.types';

export const ServicesSpecialisms: React.FC<{ solicitor: Solicitor }> = ({ solicitor }) => {
  const services =
    solicitor.servicesAndSpecialisms && solicitor.servicesAndSpecialisms.length > 0
      ? solicitor.servicesAndSpecialisms
      : [
          {
            id: 1,
            name: solicitor.practiceAreas[0] || 'Legal Services',
            slug: 'legal-services',
            description: '',
            specialisms: solicitor.specialisms || [],
          },
        ];

  return (
    <div className="w-full p-6 sm:p-8 bg-white rounded-xl border border-slate-200 flex flex-col justify-start items-start">
      <h2 className="text-sky-950 text-xl font-bold font-['Lora',serif] leading-7">
        Services &amp; Specialisms
      </h2>

      <div className="w-full pt-5 flex flex-col gap-5">
        {services.map((service) => (
          <div key={service.id} className="w-full flex items-start gap-4">
            {/* Practice Icon */}
            <div className="size-10 bg-indigo-100 rounded-lg flex justify-center items-center shrink-0">
              <Users className="w-5 h-5 text-[#020DA8]" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 flex flex-col">
              <h3 className="text-sky-950 text-base font-semibold font-['Source_Sans_3',sans-serif] leading-6">
                {service.name}
              </h3>
              {service.description && (
                <p className="text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5 pt-1">
                  {service.description}
                </p>
              )}

              {service.specialisms.length > 0 && (
                <div className="pt-2 flex flex-wrap items-center gap-1.5">
                  {service.specialisms.map((sp) => (
                    <div
                      key={sp}
                      className="px-2 py-0.5 bg-slate-100 rounded-md border border-slate-200 flex items-center"
                    >
                      <span className="text-slate-700 text-xs font-medium font-['Source_Sans_3',sans-serif] leading-4">
                        {sp}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
