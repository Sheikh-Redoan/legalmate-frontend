import React from 'react';
import { Info, Clock, Check } from 'lucide-react';
import { Solicitor } from '../../../../types/solicitor.types';

export const FeesPricingTable: React.FC<{ solicitor: Solicitor }> = ({ solicitor }) => {
  const practiceName = solicitor.practiceAreas[0] || 'Family Law';

  return (
    <div className="w-full p-6 sm:p-8 bg-white rounded-xl border border-slate-200 flex flex-col justify-start items-start">
      <h2 className="text-sky-950 text-xl font-bold font-['Lora',serif] leading-7">
        Fees &amp; Pricing
      </h2>

      {/* Pricing Rows Table Container */}
      <div className="w-full pt-5">
        <div className="w-full rounded-lg border border-slate-200 flex flex-col divide-y divide-slate-200 overflow-hidden">
          {/* Row 1: Free First Consultation */}
          <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-emerald-50 rounded-md border border-emerald-200 text-emerald-700 text-xs font-medium font-['Source_Sans_3',sans-serif] leading-4 flex items-center gap-1">
                  <Check className="w-3 h-3 text-emerald-700 stroke-[2.5]" />
                  <span>Free first consultation</span>
                </span>
                <span className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif]">
                  {practiceName}
                </span>
              </div>
              <p className="text-gray-800 text-base font-medium font-['Source_Sans_3',sans-serif] leading-6 pt-1.5">
                Free 30-minute first consultation
              </p>
            </div>
            <div className="text-left sm:text-right shrink-0">
              <span className="text-sky-950 text-lg font-bold font-['Source_Sans_3',sans-serif] leading-7">
                Free
              </span>
            </div>
          </div>

          {/* Row 2: Fixed Fee */}
          <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-sky-950/5 rounded-md border border-sky-950/10 text-sky-950 text-xs font-medium font-['Source_Sans_3',sans-serif] leading-4">
                  Fixed fee
                </span>
                <span className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif]">
                  {practiceName}
                </span>
              </div>
              <p className="text-gray-800 text-base font-medium font-['Source_Sans_3',sans-serif] leading-6 pt-1.5">
                Uncontested divorce
              </p>
              <p className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif] leading-4 pt-0.5">
                Court fee charged separately.
              </p>
            </div>
            <div className="text-left sm:text-right shrink-0">
              <div className="text-sky-950 text-lg font-bold font-['Source_Sans_3',sans-serif] leading-7">
                From £650
              </div>
              <div className="text-slate-500 text-xs font-medium font-['Source_Sans_3',sans-serif] leading-4">
                + VAT
              </div>
            </div>
          </div>

          {/* Row 3: Hourly Rate */}
          <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-slate-100 rounded-md border border-slate-200 text-slate-700 text-xs font-medium font-['Source_Sans_3',sans-serif] leading-4">
                  Hourly rate
                </span>
                <span className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif]">
                  {practiceName}
                </span>
              </div>
              <p className="text-gray-800 text-base font-medium font-['Source_Sans_3',sans-serif] leading-6 pt-1.5">
                Financial settlement work
              </p>
            </div>
            <div className="text-left sm:text-right shrink-0">
              <div className="text-sky-950 text-lg font-bold font-['Source_Sans_3',sans-serif] leading-7">
                £210–£260 / hour
              </div>
              <div className="text-slate-500 text-xs font-medium font-['Source_Sans_3',sans-serif] leading-4">
                + VAT
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer Footer */}
        <div className="pt-4 flex items-center gap-2 text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif]">
          <Info className="w-4 h-4 text-slate-500 shrink-0" />
          <span>
            Fees are supplied by the solicitor and may change. Always confirm costs in writing before instructing a solicitor.
          </span>
        </div>
      </div>
    </div>
  );
};
