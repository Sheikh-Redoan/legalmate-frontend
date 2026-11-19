import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Check, X } from 'lucide-react';
import { useFilterStore } from '../../../../stores/useFilterStore';

export interface FilterSidebarProps {
  onCloseMobile?: () => void;
  className?: string;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({ onCloseMobile, className }) => {
  const { filters, setFilter, resetFilters } = useFilterStore();

  // Collapsible sections state
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    practice: true,
    fees: true,
    distance: true,
    price: true,
    rating: true,
    language: true,
    availability: true,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Practice areas list
  const practiceAreas = [
    'Family Law',
    'Property & Conveyancing',
    'Employment Law',
    'Personal Injury',
    'Wills, Trusts & Probate',
    'Immigration & Visas',
    'Criminal Defence',
    'Commercial Law',
  ];

  // Languages list
  const languagesList = [
    'English',
    'French',
    'Gujarati',
    'Hindi',
    'Portuguese',
    'Punjabi',
    'Spanish',
    'Urdu',
    'Yoruba',
  ];

  // Price range options
  const priceOptions = [
    { label: 'Any price', value: undefined },
    { label: 'Under £250', value: 250 },
    { label: '£250 – £500', value: 500 },
    { label: '£500 – £1,000', value: 1000 },
    { label: 'Over £1,000', value: 9999 },
  ];

  // Rating options
  const ratingOptions = [
    { label: 'All ratings', value: undefined },
    { label: '3+ stars', value: 3.0 },
    { label: '4+ stars', value: 4.0 },
    { label: '4.5+ stars', value: 4.5 },
  ];

  const handlePracticeChange = (pa: string) => {
    if (filters.practiceArea === pa) {
      setFilter('practiceArea', undefined);
    } else {
      setFilter('practiceArea', pa);
    }
  };

  const handleLanguageToggle = (lang: string) => {
    const current = filters.languages || [];
    if (current.includes(lang)) {
      setFilter('languages', current.filter((l) => l !== lang));
    } else {
      setFilter('languages', [...current, lang]);
    }
  };

  return (
    <div
      className={`w-full lg:w-72 p-5 bg-white rounded-xl border border-slate-200 flex flex-col justify-start items-start ${
        className || ''
      }`}
    >
      {/* Header */}
      <div className="w-full flex justify-between items-center pb-2">
        <h3 className="text-sky-950 text-base font-semibold font-['Source_Sans_3',sans-serif] leading-6">
          Filters
        </h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetFilters}
            className="text-slate-600 hover:text-[#020DA8] text-sm font-medium font-['Source_Sans_3',sans-serif] leading-5 transition-colors cursor-pointer"
          >
            Clear All
          </button>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Section 1: Practice Area */}
      <div className="w-full py-5 border-b border-slate-200 flex flex-col">
        <button
          type="button"
          onClick={() => toggleSection('practice')}
          className="w-full flex justify-between items-center text-sky-950 text-sm font-semibold font-['Source_Sans_3',sans-serif] leading-5 cursor-pointer select-none"
        >
          <span>Practice Area</span>
          {openSections.practice ? (
            <ChevronUp className="w-4 h-4 text-slate-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-600" />
          )}
        </button>

        {openSections.practice && (
          <div className="pt-3.5 flex flex-col gap-2.5">
            {practiceAreas.map((pa) => {
              const isChecked = filters.practiceArea?.toLowerCase() === pa.toLowerCase();
              return (
                <label
                  key={pa}
                  className="flex items-center gap-3 cursor-pointer select-none group"
                >
                  <div
                    className={`w-4 h-4 rounded-xs border flex items-center justify-center transition-colors ${
                      isChecked
                        ? 'bg-sky-950 border-sky-950 text-white'
                        : 'bg-white border-neutral-400 group-hover:border-neutral-600'
                    }`}
                    onClick={() => handlePracticeChange(pa)}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                    {pa}
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* Section 2: Fee Structure */}
      <div className="w-full py-5 border-b border-slate-200 flex flex-col">
        <button
          type="button"
          onClick={() => toggleSection('fees')}
          className="w-full flex justify-between items-center text-sky-950 text-sm font-semibold font-['Source_Sans_3',sans-serif] leading-5 cursor-pointer select-none"
        >
          <span>Fee Structure</span>
          {openSections.fees ? (
            <ChevronUp className="w-4 h-4 text-slate-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-600" />
          )}
        </button>

        {openSections.fees && (
          <div className="pt-3.5 flex flex-col gap-2.5">
            <label className="flex items-center gap-3 cursor-pointer select-none group">
              <div
                className={`w-4 h-4 rounded-xs border flex items-center justify-center transition-colors ${
                  filters.feeType === 'fixed'
                    ? 'bg-sky-950 border-sky-950 text-white'
                    : 'bg-white border-neutral-400 group-hover:border-neutral-600'
                }`}
                onClick={() =>
                  setFilter('feeType', filters.feeType === 'fixed' ? undefined : 'fixed')
                }
              >
                {filters.feeType === 'fixed' && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                Fixed Fee
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer select-none group">
              <div
                className={`w-4 h-4 rounded-xs border flex items-center justify-center transition-colors ${
                  filters.feeType === 'hourly'
                    ? 'bg-sky-950 border-sky-950 text-white'
                    : 'bg-white border-neutral-400 group-hover:border-neutral-600'
                }`}
                onClick={() =>
                  setFilter('feeType', filters.feeType === 'hourly' ? undefined : 'hourly')
                }
              >
                {filters.feeType === 'hourly' && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                Hourly Rate
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer select-none group">
              <div
                className={`w-4 h-4 rounded-xs border flex items-center justify-center transition-colors ${
                  filters.freeConsultationOnly
                    ? 'bg-sky-950 border-sky-950 text-white'
                    : 'bg-white border-neutral-400 group-hover:border-neutral-600'
                }`}
                onClick={() =>
                  setFilter('freeConsultationOnly', !filters.freeConsultationOnly)
                }
              >
                {filters.freeConsultationOnly && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                Free First Consultation
              </span>
            </label>
          </div>
        )}
      </div>

      {/* Section 3: Distance */}
      <div className="w-full py-5 border-b border-slate-200 flex flex-col">
        <button
          type="button"
          onClick={() => toggleSection('distance')}
          className="w-full flex justify-between items-center text-sky-950 text-sm font-semibold font-['Source_Sans_3',sans-serif] leading-5 cursor-pointer select-none"
        >
          <span>Distance</span>
          {openSections.distance ? (
            <ChevronUp className="w-4 h-4 text-slate-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-600" />
          )}
        </button>

        {openSections.distance && (
          <div className="pt-3.5 flex flex-col gap-3">
            <p className="text-slate-600 text-xs font-normal font-['Source_Sans_3',sans-serif] leading-5">
              Enter a location above to filter by distance.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {[5, 10, 25, 50].map((dist) => {
                const isActive = filters.distanceMiles === dist;
                return (
                  <button
                    key={dist}
                    type="button"
                    onClick={() =>
                      setFilter('distanceMiles', isActive ? undefined : dist)
                    }
                    className={`h-10 px-3 rounded-lg border text-sm font-medium font-['Source_Sans_3',sans-serif] leading-5 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-sky-950 border-sky-950 text-white'
                        : 'bg-white border-slate-200 text-sky-950 hover:border-slate-300'
                    }`}
                  >
                    {dist} mi
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Section 4: Price Range */}
      <div className="w-full py-5 border-b border-slate-200 flex flex-col">
        <button
          type="button"
          onClick={() => toggleSection('price')}
          className="w-full flex justify-between items-center text-sky-950 text-sm font-semibold font-['Source_Sans_3',sans-serif] leading-5 cursor-pointer select-none"
        >
          <span>Price Range</span>
          {openSections.price ? (
            <ChevronUp className="w-4 h-4 text-slate-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-600" />
          )}
        </button>

        {openSections.price && (
          <div className="pt-3.5 flex flex-col gap-2.5">
            {priceOptions.map((opt) => {
              const isSelected = filters.maxHourlyRate === opt.value;
              return (
                <label
                  key={opt.label}
                  className="flex items-center gap-3 cursor-pointer select-none group"
                  onClick={() => setFilter('maxHourlyRate', opt.value)}
                >
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'border-sky-950'
                        : 'border-neutral-400 group-hover:border-neutral-600'
                    }`}
                  >
                    {isSelected && <div className="w-2.5 h-2.5 bg-sky-950 rounded-full" />}
                  </div>
                  <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                    {opt.label}
                  </span>
                </label>
              );
            })}
            <p className="text-slate-600 text-xs font-normal font-['Source_Sans_3',sans-serif] leading-5 pt-1.5">
              Based on the lowest listed fee, excluding VAT.
            </p>
          </div>
        )}
      </div>

      {/* Section 5: Minimum Google Rating */}
      <div className="w-full py-5 border-b border-slate-200 flex flex-col">
        <button
          type="button"
          onClick={() => toggleSection('rating')}
          className="w-full flex justify-between items-center text-sky-950 text-sm font-semibold font-['Source_Sans_3',sans-serif] leading-5 cursor-pointer select-none"
        >
          <span>Minimum Google Rating</span>
          {openSections.rating ? (
            <ChevronUp className="w-4 h-4 text-slate-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-600" />
          )}
        </button>

        {openSections.rating && (
          <div className="pt-3.5 flex flex-col gap-2.5">
            {ratingOptions.map((opt) => {
              const isSelected = filters.minRating === opt.value;
              return (
                <label
                  key={opt.label}
                  className="flex items-center gap-3 cursor-pointer select-none group"
                  onClick={() => setFilter('minRating', opt.value)}
                >
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'border-sky-950'
                        : 'border-neutral-400 group-hover:border-neutral-600'
                    }`}
                  >
                    {isSelected && <div className="w-2.5 h-2.5 bg-sky-950 rounded-full" />}
                  </div>
                  <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                    {opt.label}
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* Section 6: Language */}
      <div className="w-full py-5 border-b border-slate-200 flex flex-col">
        <button
          type="button"
          onClick={() => toggleSection('language')}
          className="w-full flex justify-between items-center text-sky-950 text-sm font-semibold font-['Source_Sans_3',sans-serif] leading-5 cursor-pointer select-none"
        >
          <span>Language</span>
          {openSections.language ? (
            <ChevronUp className="w-4 h-4 text-slate-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-600" />
          )}
        </button>

        {openSections.language && (
          <div className="pt-3.5 flex flex-col gap-2.5 max-h-60 overflow-y-auto custom-scrollbar">
            {languagesList.map((lang) => {
              const isChecked = filters.languages?.includes(lang);
              return (
                <label
                  key={lang}
                  className="flex items-center gap-3 cursor-pointer select-none group"
                  onClick={() => handleLanguageToggle(lang)}
                >
                  <div
                    className={`w-4 h-4 rounded-xs border flex items-center justify-center transition-colors ${
                      isChecked
                        ? 'bg-sky-950 border-sky-950 text-white'
                        : 'bg-white border-neutral-400 group-hover:border-neutral-600'
                    }`}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                    {lang}
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* Section 7: Availability */}
      <div className="w-full pt-5 flex flex-col">
        <button
          type="button"
          onClick={() => toggleSection('availability')}
          className="w-full flex justify-between items-center text-sky-950 text-sm font-semibold font-['Source_Sans_3',sans-serif] leading-5 cursor-pointer select-none"
        >
          <span>Availability</span>
          {openSections.availability ? (
            <ChevronUp className="w-4 h-4 text-slate-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-600" />
          )}
        </button>

        {openSections.availability && (
          <div className="pt-3.5 flex flex-col gap-2.5">
            <label className="flex items-center gap-3 cursor-pointer select-none group">
              <div
                className={`w-4 h-4 rounded-xs border flex items-center justify-center transition-colors ${
                  filters.acceptingNewClientsOnly
                    ? 'bg-sky-950 border-sky-950 text-white'
                    : 'bg-white border-neutral-400 group-hover:border-neutral-600'
                }`}
                onClick={() =>
                  setFilter(
                    'acceptingNewClientsOnly' as any,
                    !(filters as any).acceptingNewClientsOnly
                  )
                }
              >
                {(filters as any).acceptingNewClientsOnly && (
                  <Check className="w-3 h-3 stroke-[3]" />
                )}
              </div>
              <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                Accepting new clients
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer select-none group">
              <div
                className={`w-4 h-4 rounded-xs border flex items-center justify-center transition-colors ${
                  (filters as any).eveningAppointmentsOnly
                    ? 'bg-sky-950 border-sky-950 text-white'
                    : 'bg-white border-neutral-400 group-hover:border-neutral-600'
                }`}
                onClick={() =>
                  setFilter(
                    'eveningAppointmentsOnly' as any,
                    !(filters as any).eveningAppointmentsOnly
                  )
                }
              >
                {(filters as any).eveningAppointmentsOnly && (
                  <Check className="w-3 h-3 stroke-[3]" />
                )}
              </div>
              <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                Evening appointments
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer select-none group">
              <div
                className={`w-4 h-4 rounded-xs border flex items-center justify-center transition-colors ${
                  filters.videoConsultationOnly
                    ? 'bg-sky-950 border-sky-950 text-white'
                    : 'bg-white border-neutral-400 group-hover:border-neutral-600'
                }`}
                onClick={() =>
                  setFilter('videoConsultationOnly', !filters.videoConsultationOnly)
                }
              >
                {filters.videoConsultationOnly && (
                  <Check className="w-3 h-3 stroke-[3]" />
                )}
              </div>
              <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                Video appointments
              </span>
            </label>
          </div>
        )}
      </div>

      {onCloseMobile && (
        <div className="w-full pt-6 lg:hidden">
          <button
            type="button"
            className="w-full py-3 bg-[#020DA8] text-white font-semibold font-['Source_Sans_3',sans-serif] rounded-lg shadow-sm"
            onClick={onCloseMobile}
          >
            Apply Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterSidebar;
