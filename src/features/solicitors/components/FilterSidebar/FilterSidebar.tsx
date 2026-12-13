import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Check, X } from 'lucide-react';
import { useDirectoryFilters } from '../../hooks/useDirectoryFilters';
import { DISTANCE_OPTIONS } from '../../../../config/constants';
import { useHomepageData } from '../../../public/hooks/useHomepageData';
import { PriceRangeBracket } from '../../../../types/solicitor.types';

export interface FilterSidebarProps {
  onCloseMobile?: () => void;
  className?: string;
}

const DEFAULT_PRACTICE_AREAS = [
  { name: 'Family Law', slug: 'family-law' },
  { name: 'Property & Conveyancing', slug: 'property-conveyancing' },
  { name: 'Employment Law', slug: 'employment-law' },
  { name: 'Personal Injury', slug: 'personal-injury' },
  { name: 'Wills, Probate & Estates', slug: 'wills-probate' },
  { name: 'Immigration & Visas', slug: 'immigration-visas' },
  { name: 'Criminal Defence', slug: 'criminal-defence' },
  { name: 'Commercial Litigation', slug: 'commercial-litigation' },
];

export const FilterSidebar: React.FC<FilterSidebarProps> = ({ onCloseMobile, className }) => {
  const { filters, setFilter, resetFilters } = useDirectoryFilters();
  const { data: homepageData } = useHomepageData();

  // Collapsible sections state
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    practice: true,
    fees: true,
    price: true,
    rating: true,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const practiceAreas =
    homepageData?.practice_area_list && homepageData.practice_area_list.length > 0
      ? homepageData.practice_area_list.map((pa) => ({ name: pa.name, slug: pa.slug }))
      : DEFAULT_PRACTICE_AREAS;

  // Price range options matching /api/solicitors `price_range`
  const priceOptions: Array<{ label: string; value: PriceRangeBracket | undefined }> = [
    { label: 'Any price', value: undefined },
    { label: 'Under £150 / hr', value: 'under_150' },
    { label: '£150 – £250 / hr', value: '150_250' },
    { label: '£250 – £350 / hr', value: '250_350' },
    { label: 'Over £350 / hr', value: 'over_350' },
  ];

  // Rating options matching /api/solicitors `min_rating`
  const ratingOptions = [
    { label: 'All ratings', value: undefined },
    { label: '3+ stars', value: 3 },
    { label: '4+ stars', value: 4 },
    { label: '4.5+ stars', value: 4.5 },
  ];

  const handlePracticeChange = (slug: string) => {
    if (filters.practiceArea === slug) {
      setFilter('practiceArea', undefined);
    } else {
      setFilter('practiceArea', slug);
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
      {filters.distanceMiles !== undefined && <label className="w-full py-4 text-sm font-semibold text-sky-950">Search radius
        <select className="mt-2 w-full rounded-lg border p-2" value={filters.distanceMiles} onChange={e => setFilter('distanceMiles', Number(e.target.value))}>
          {!DISTANCE_OPTIONS.some(d => d.value === filters.distanceMiles) && <option value={filters.distanceMiles}>Within {filters.distanceMiles} miles</option>}
          {DISTANCE_OPTIONS.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
        </select>
      </label>}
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
              const isChecked =
                filters.practiceArea?.toLowerCase() === pa.slug.toLowerCase() ||
                filters.practiceArea?.toLowerCase() === pa.name.toLowerCase();
              return (
                <label
                  key={pa.slug}
                  className="flex items-center gap-3 cursor-pointer select-none group"
                >
                  <div
                    className={`w-4 h-4 rounded-xs border flex items-center justify-center transition-colors ${
                      isChecked
                        ? 'bg-sky-950 border-sky-950 text-white'
                        : 'bg-white border-neutral-400 group-hover:border-neutral-600'
                    }`}
                    onClick={() => handlePracticeChange(pa.slug)}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span
                    onClick={() => handlePracticeChange(pa.slug)}
                    className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5"
                  >
                    {pa.name}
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
            <label
              className="flex items-center gap-3 cursor-pointer select-none group"
              onClick={() =>
                setFilter('feeType', filters.feeType === 'fixed_fee' ? undefined : 'fixed_fee')
              }
            >
              <div
                className={`w-4 h-4 rounded-xs border flex items-center justify-center transition-colors ${
                  filters.feeType === 'fixed_fee'
                    ? 'bg-sky-950 border-sky-950 text-white'
                    : 'bg-white border-neutral-400 group-hover:border-neutral-600'
                }`}
              >
                {filters.feeType === 'fixed_fee' && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                Fixed Fee
              </span>
            </label>

            <label
              className="flex items-center gap-3 cursor-pointer select-none group"
              onClick={() =>
                setFilter('feeType', filters.feeType === 'hourly_rate' ? undefined : 'hourly_rate')
              }
            >
              <div
                className={`w-4 h-4 rounded-xs border flex items-center justify-center transition-colors ${
                  filters.feeType === 'hourly_rate'
                    ? 'bg-sky-950 border-sky-950 text-white'
                    : 'bg-white border-neutral-400 group-hover:border-neutral-600'
                }`}
              >
                {filters.feeType === 'hourly_rate' && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-gray-800 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5">
                Hourly Rate
              </span>
            </label>

            <label
              className="flex items-center gap-3 cursor-pointer select-none group"
              onClick={() =>
                setFilter('freeConsultationOnly', !filters.freeConsultationOnly)
              }
            >
              <div
                className={`w-4 h-4 rounded-xs border flex items-center justify-center transition-colors ${
                  filters.freeConsultationOnly
                    ? 'bg-sky-950 border-sky-950 text-white'
                    : 'bg-white border-neutral-400 group-hover:border-neutral-600'
                }`}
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

      {/* Section 3: Price Range */}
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
              const isSelected = filters.priceRange === opt.value;
              return (
                <label
                  key={opt.label}
                  className="flex items-center gap-3 cursor-pointer select-none group"
                  onClick={() => setFilter('priceRange', opt.value)}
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
              Based on listed hourly rate, excluding VAT.
            </p>
          </div>
        )}
      </div>

      {/* Section 4: Minimum Google Rating */}
      <div className="w-full pt-5 flex flex-col">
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
