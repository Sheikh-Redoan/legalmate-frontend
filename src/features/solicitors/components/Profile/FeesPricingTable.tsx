import React from 'react';
import { Link } from 'react-router-dom';
import { Info, Check, ArrowRight } from 'lucide-react';
import { Solicitor } from '../../../../types/solicitor.types';

export const FeesPricingTable: React.FC<{ solicitor: Solicitor }> = ({ solicitor }) => {
  const fees = solicitor.feesAndPricing;
  const tiers = fees?.tiers || [];
  const offersFree =
    fees?.offersFreeConsultation ?? solicitor.feeStructure.consultationType === 'free';
  const disclaimer =
    fees?.disclaimer ||
    'Fees are supplied by the solicitor and may change. Always confirm costs in writing before instructing a solicitor.';

  return (
    <div className="w-full p-6 sm:p-8 bg-white rounded-xl border border-slate-200 flex flex-col justify-start items-start">
      <h2 className="text-sky-950 text-xl font-bold font-['Lora',serif] leading-7">
        Fees &amp; Pricing
      </h2>

      {/* Pricing Rows Table Container */}
      <div className="w-full pt-5">
        <div className="w-full rounded-lg border border-slate-200 flex flex-col divide-y divide-slate-200 overflow-hidden">
          {offersFree && (
            <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-emerald-50 rounded-md border border-emerald-200 text-emerald-700 text-xs font-medium font-['Source_Sans_3',sans-serif] leading-4 flex items-center gap-1">
                    <Check className="w-3 h-3 text-emerald-700 stroke-[2.5]" />
                    <span>Free first consultation</span>
                  </span>
                  <span className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif]">
                    {solicitor.practiceAreas[0] || ''}
                  </span>
                </div>
                <p className="text-gray-800 text-base font-medium font-['Source_Sans_3',sans-serif] leading-6 pt-1.5">
                  Initial consultation
                </p>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <span className="text-sky-950 text-lg font-bold font-['Source_Sans_3',sans-serif] leading-7">
                  Free
                </span>
              </div>
            </div>
          )}

          {tiers.length > 0 ? (
            tiers.map((tier, idx) => (
              <div
                key={`${tier.title}-${idx}`}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white"
              >
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-md border text-xs font-medium font-['Source_Sans_3',sans-serif] leading-4 ${
                        tier.type === 'fixed_fee'
                          ? 'bg-sky-950/5 border-sky-950/10 text-sky-950'
                          : 'bg-slate-100 border-slate-200 text-slate-700'
                      }`}
                    >
                      {tier.badge}
                    </span>
                    {tier.practiceArea && (
                      <span className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif]">
                        {tier.practiceArea}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-800 text-base font-medium font-['Source_Sans_3',sans-serif] leading-6 pt-1.5">
                    {tier.title}
                  </p>
                  {tier.details && (
                    <p className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif] leading-4 pt-0.5">
                      {tier.details}
                    </p>
                  )}
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <div className="text-sky-950 text-lg font-bold font-['Source_Sans_3',sans-serif] leading-7">
                    {tier.priceDisplay}
                  </div>
                  {tier.vatNote && (
                    <div className="text-slate-500 text-xs font-medium font-['Source_Sans_3',sans-serif] leading-4">
                      {tier.vatNote}
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
              <div className="flex flex-col">
                <p className="text-gray-800 text-base font-medium font-['Source_Sans_3',sans-serif] leading-6">
                  {fees?.feeDescription || solicitor.feeDescription || 'Standard legal fees'}
                </p>
              </div>
              {solicitor.feeStructure.hourlyRateFrom ? (
                <div className="text-left sm:text-right shrink-0">
                  <div className="text-sky-950 text-lg font-bold font-['Source_Sans_3',sans-serif] leading-7">
                    £{solicitor.feeStructure.hourlyRateFrom} / hour
                  </div>
                  <div className="text-slate-500 text-xs font-medium font-['Source_Sans_3',sans-serif] leading-4">
                    + VAT
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {fees?.moreSolicitorsLink?.url && (
          <div className="pt-4">
            <Link
              to={fees.moreSolicitorsLink.url}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#020DA8] hover:underline font-['Source_Sans_3',sans-serif]"
            >
              <span>{fees.moreSolicitorsLink.text}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* Disclaimer Footer */}
        <div className="pt-4 flex items-center gap-2 text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif]">
          <Info className="w-4 h-4 text-slate-500 shrink-0" />
          <span>{disclaimer}</span>
        </div>
      </div>
    </div>
  );
};
