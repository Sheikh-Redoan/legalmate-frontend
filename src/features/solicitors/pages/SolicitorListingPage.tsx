import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  ChevronDown,
  Check,
  SlidersHorizontal,
  Scale,
  ArrowRight,
} from 'lucide-react';
import { useSolicitorSearch } from '../hooks/useSolicitorSearch';
import { useFilterStore } from '../../../stores/useFilterStore';
import { searchParamsToFilterParams, filterParamsToSearchParams } from '../../../utils/urlParams';
import { FilterSidebar } from '../components/FilterSidebar/FilterSidebar';
import { SolicitorCard } from '../components/SolicitorCard';
import { SolicitorSortSelect } from '../components/SolicitorSortSelect';
import { Skeleton } from '../../../components/ui/Skeleton';
import { Pagination } from '../../../components/ui/Pagination';
import { Button } from '../../../components/ui/Button';
import { SEOHead } from '../../../components/seo/SEOHead';

const POPULAR_SERVICES = [
  'Family Law',
  'Property & Conveyancing',
  'Employment Law',
  'Personal Injury',
  'Wills, Trusts & Probate',
  'Immigration & Visas',
  'Criminal Defence',
  'Commercial Law',
];

export const SolicitorListingPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { filters, setFilters, resetFilters } = useFilterStore();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const navigate = useNavigate();

  // Search input state
  const [practiceInput, setPracticeInput] = useState<string>(filters.practiceArea || '');
  const [locationInput, setLocationInput] = useState<string>(filters.location || '');
  const [isPracticeDropdownOpen, setIsPracticeDropdownOpen] = useState(false);
  const practiceDropdownRef = useRef<HTMLDivElement>(null);

  // Sync initial URL params to Zustand store
  useEffect(() => {
    const parsed = searchParamsToFilterParams(searchParams);
    setFilters(parsed);
  }, []);

  // Sync filters back to URL query params
  useEffect(() => {
    const params = filterParamsToSearchParams(filters);
    setSearchParams(params, { replace: true });
    setPracticeInput(filters.practiceArea || '');
    setLocationInput(filters.location || '');
  }, [filters]);

  // Click outside to close practice dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        practiceDropdownRef.current &&
        !practiceDropdownRef.current.contains(event.target as Node)
      ) {
        setIsPracticeDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const { data, isLoading } = useSolicitorSearch(filters);

  const solicitors = data?.items || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / 10) || 1;

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setFilters({
      practiceArea: practiceInput || undefined,
      location: locationInput.trim() || undefined,
      page: 1,
    });
  };

  const handleSelectPractice = (service: string) => {
    setPracticeInput(service);
    setIsPracticeDropdownOpen(false);
    setFilters({
      practiceArea: service || undefined,
      page: 1,
    });
  };

  const handleClearPractice = () => {
    setPracticeInput('');
    setIsPracticeDropdownOpen(false);
    setFilters({
      practiceArea: undefined,
      page: 1,
    });
  };

  const handleContactClick = (solicitor: { id: string; slug?: string }) => {
    navigate(`/solicitors/${solicitor.slug || solicitor.id}`);
  };

  return (
    <>
      <SEOHead
        title="Find a Solicitor | Compare Legal Fees & Google Reviews | LegalMate"
        description="Compare expertise, read verified Google reviews, and find the right SRA-regulated solicitor for your legal needs across the UK."
        canonicalUrl="https://legalmate.co.uk/find-solicitor"
      />

      <div className="w-full bg-white min-h-screen">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 flex flex-col gap-8 lg:gap-10">
          {/* Top Section: Breadcrumbs & Header */}
          <div className="w-full flex flex-col gap-6">
            <div className="flex flex-col">
              {/* Breadcrumbs */}
              <div className="flex items-center gap-1.5 text-xs text-gray-500 font-['Source_Sans_3',sans-serif]">
                <Link to="/" className="hover:text-blue-800 transition-colors">
                  Home
                </Link>
                <span className="font-['Plus_Jakarta_Sans',sans-serif] text-gray-400">/</span>
                <span className="font-semibold text-gray-600">Find a solicitor</span>
              </div>

              {/* Eyebrow */}
              <div className="pt-7 flex items-center">
                <span className="text-[#020DA8] text-xs font-extrabold font-['Source_Sans_3',sans-serif] uppercase tracking-widest">
                  THE RIGHT EXPERT, FOR YOUR NEXT STEP
                </span>
              </div>

              {/* Title */}
              <div className="pt-3.5">
                <h1 className="text-slate-900 text-3xl sm:text-4xl md:text-5xl font-semibold font-['Lora',serif] leading-tight md:leading-[60px]">
                  Good advice is closer than you think.
                </h1>
              </div>

              {/* Subtitle */}
              <div className="pt-3 max-w-[620px]">
                <p className="text-gray-500 text-base font-normal font-['Source_Sans_3',sans-serif] leading-6 sm:leading-7">
                  Compare expertise, read reviews, and find the right fit for you.
                </p>
              </div>
            </div>

            {/* Search Bar Container */}
            <form
              onSubmit={handleSearchSubmit}
              className="w-full p-2.5 sm:p-3 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-black/10 shadow-[0px_2px_8px_rgba(0,0,0,0.04)] flex flex-col md:flex-row items-stretch md:items-center gap-3 transition-all"
            >
              {/* Field 1: What can we help you with? */}
              <div
                ref={practiceDropdownRef}
                className="relative flex-1 bg-zinc-100 hover:bg-zinc-200/80 transition-colors rounded-xl px-4 py-2.5 sm:py-3 flex flex-col justify-center min-h-[64px] cursor-pointer"
                onClick={() => setIsPracticeDropdownOpen(!isPracticeDropdownOpen)}
              >
                <span className="text-slate-900 text-xs font-extrabold font-['Source_Sans_3',sans-serif] leading-5 select-none">
                  What can we help you with?
                </span>
                <div className="pt-1 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 overflow-hidden flex-1">
                    <Search className="w-4 h-4 text-[#020DA8] shrink-0" />
                    <span
                      className={`text-base font-semibold font-['Source_Sans_3',sans-serif] truncate ${
                        practiceInput ? 'text-gray-900' : 'text-gray-900'
                      }`}
                    >
                      {practiceInput || 'Choose a legal service'}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-yellow-700 shrink-0 transition-transform duration-200 ${
                      isPracticeDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>

                {/* Dropdown Options */}
                {isPracticeDropdownOpen && (
                  <div className="absolute left-0 right-0 top-[calc(100%+8px)] bg-white rounded-xl shadow-2xl border border-slate-200 py-2 z-50 max-h-64 overflow-y-auto custom-scrollbar animate-in fade-in zoom-in-95 duration-150">
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        handleClearPractice();
                      }}
                      className="px-4 py-2 text-sm font-semibold font-['Source_Sans_3',sans-serif] text-slate-500 hover:bg-slate-50 flex items-center justify-between cursor-pointer border-b border-slate-100"
                    >
                      <span>All Legal Services</span>
                      {!practiceInput && <Check className="w-4 h-4 text-[#020DA8]" />}
                    </div>
                    {POPULAR_SERVICES.map((pa) => (
                      <div
                        key={pa}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectPractice(pa);
                        }}
                        className={`px-4 py-2 text-sm font-['Source_Sans_3',sans-serif] flex items-center justify-between cursor-pointer transition-colors ${
                          practiceInput === pa
                            ? 'bg-blue-50 text-[#020DA8] font-bold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{pa}</span>
                        {practiceInput === pa && <Check className="w-4 h-4 text-[#020DA8]" />}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Field 2: Where do you need help? */}
              <div className="flex-1 bg-zinc-100 hover:bg-zinc-200/80 focus-within:bg-white focus-within:ring-2 focus-within:ring-[#020DA8]/20 transition-all rounded-xl px-4 py-2.5 sm:py-3 flex flex-col justify-center min-h-[64px]">
                <label
                  htmlFor="listing-location-input"
                  className="text-slate-900 text-xs font-extrabold font-['Source_Sans_3',sans-serif] leading-5 select-none block"
                >
                  Where do you need help?
                </label>
                <div className="pt-1 flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#020DA8] shrink-0" />
                  <input
                    id="listing-location-input"
                    type="text"
                    placeholder="Town, city or postcode"
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                    className="w-full bg-transparent text-base font-semibold font-['Source_Sans_3',sans-serif] text-slate-900 placeholder:text-gray-500 placeholder:font-normal focus:outline-none"
                  />
                </div>
              </div>

              {/* Field 3: Find my solicitor Button */}
              <button
                type="submit"
                className="h-14 md:h-16 px-6 bg-[#020DA8] hover:bg-[#001cd9] text-white text-base font-semibold font-['Source_Sans_3',sans-serif] rounded-xl flex items-center justify-center gap-2 shadow-sm hover:shadow-md active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Find my solicitor</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>

          {/* Main Layout Grid */}
          <div className="w-full flex flex-col lg:flex-row items-start gap-8">
            {/* Desktop Left Column: Filter Sidebar */}
            <div className="hidden lg:block w-72 shrink-0 sticky top-24">
              <FilterSidebar />
            </div>

            {/* Mobile Controls: Filter Trigger & Sort (Visible only on < lg) */}
            <div className="w-full flex items-center justify-between pb-2 border-b border-slate-200 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-slate-200 text-sky-950 text-sm font-semibold font-['Source_Sans_3',sans-serif] shadow-xs hover:bg-slate-50 transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4 text-sky-950" />
                <span>Filters</span>
              </button>

              <SolicitorSortSelect
                value={filters.sortBy || 'recommended'}
                onChange={(val) => setFilters({ sortBy: val, page: 1 })}
              />
            </div>

            {/* Right Column: Results List */}
            <div className="flex-1 min-w-0 w-full flex flex-col">
              {/* Desktop Sort Header */}
              <div className="hidden lg:flex justify-end pb-4">
                <SolicitorSortSelect
                  value={filters.sortBy || 'recommended'}
                  onChange={(val) => setFilters({ sortBy: val, page: 1 })}
                />
              </div>

              {/* Loading State */}
              {isLoading && (
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="p-6 bg-white rounded-xl border border-slate-200 space-y-4 animate-pulse"
                    >
                      <div className="flex items-center gap-4">
                        <Skeleton variant="circular" className="w-16 h-16" />
                        <div className="space-y-2 flex-1">
                          <Skeleton className="w-48 h-6" />
                          <Skeleton className="w-32 h-4" />
                        </div>
                      </div>
                      <Skeleton className="w-full h-12" />
                      <Skeleton className="w-3/4 h-8" />
                    </div>
                  ))}
                </div>
              )}

              {/* Results List */}
              {!isLoading && solicitors.length > 0 && (
                <div className="space-y-4">
                  {solicitors.map((solicitor) => (
                    <SolicitorCard
                      key={solicitor.id}
                      solicitor={solicitor}
                      onEnquireClick={handleContactClick}
                    />
                  ))}
                </div>
              )}

              {/* Empty State */}
              {!isLoading && solicitors.length === 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center my-4">
                  <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <Scale className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold font-['Lora',serif] text-slate-900">
                    No Solicitors Found Matching These Filters
                  </h3>
                  <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto font-['Source_Sans_3',sans-serif]">
                    Try broadening your distance radius, clearing selected practice areas or price filters, or resetting all criteria.
                  </p>
                  <div className="mt-6">
                    <Button variant="outline" size="sm" onClick={resetFilters}>
                      Reset All Filters
                    </Button>
                  </div>
                </div>
              )}

              {/* Pagination */}
              {!isLoading && totalPages > 1 && (
                <div className="pt-8 flex justify-center">
                  <Pagination
                    currentPage={filters.page || 1}
                    totalPages={totalPages}
                    onPageChange={(p) => setFilters({ page: p })}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Filter Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative min-h-screen flex justify-end">
            <div className="relative bg-white w-full max-w-sm p-4 overflow-y-auto h-screen shadow-2xl">
              <FilterSidebar onCloseMobile={() => setMobileFilterOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SolicitorListingPage;
