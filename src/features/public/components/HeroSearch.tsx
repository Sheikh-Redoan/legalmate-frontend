import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, ArrowRight, ChevronDown, Check } from 'lucide-react';
import { PRACTICE_AREA_LIST } from '../../../config/constants';
import { HomepagePracticeArea } from '../../../types/homepage.types';

interface HeroSearchProps {
  initialPractice?: string;
  initialLocation?: string;
  practiceAreas?: HomepagePracticeArea[];
  popularTags?: string[];
  searchBtnText?: string;
  onSearchChange?: (practice: string, location: string) => void;
}

const DEFAULT_POPULAR_TAGS = ['Divorce', 'Wills', 'Conveyancing', 'Employment'];

export const HeroSearch: React.FC<HeroSearchProps> = ({
  initialPractice = '',
  initialLocation = '',
  practiceAreas,
  popularTags,
  searchBtnText = 'Find my solicitor',
}) => {
  const [practice, setPractice] = useState(initialPractice);
  const [location, setLocation] = useState(initialLocation);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const practiceOptions =
    practiceAreas && practiceAreas.length > 0
      ? practiceAreas.map((pa) => ({ name: pa.name, slug: pa.slug }))
      : PRACTICE_AREA_LIST.map((name) => ({
          name,
          slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        }));

  const selectedPracticeLabel =
    practiceOptions.find((pa) => pa.slug === practice || pa.name === practice)?.name || practice;

  const tagsToRender =
    popularTags && popularTags.length > 0 ? popularTags : DEFAULT_POPULAR_TAGS;

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const params = new URLSearchParams();
    if (practice) params.set('practice_areas', practice);
    if (location.trim()) params.set('location', location.trim());
    navigate(`/solicitors?${params.toString()}`);
  };

  const handleSelectPractice = (selectedSlug: string) => {
    setPractice(selectedSlug);
    setIsDropdownOpen(false);
  };

  const handleQuickTagClick = (tag: string) => {
    const matchedPractice = practiceOptions.find((pa) =>
      pa.name.toLowerCase().includes(tag.toLowerCase())
    );
    const params = new URLSearchParams();
    if (matchedPractice) {
      setPractice(matchedPractice.slug);
      params.set('practice_areas', matchedPractice.slug);
    } else {
      params.set('q', tag);
    }
    if (location.trim()) params.set('location', location.trim());
    navigate(`/solicitors?${params.toString()}`);
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Search Bar Container */}
      <form
        onSubmit={handleSearch}
        className="w-full bg-white rounded-2xl p-2.5 sm:p-3 shadow-[0px_20px_50px_rgba(0,0,0,0.25)] border border-white/20 flex flex-col md:flex-row items-stretch md:items-center gap-2.5 sm:gap-3 transition-all"
      >
        {/* Field 1: What can we help you with? */}
        <div
          ref={dropdownRef}
          className="relative flex-1 bg-[#F4F4F5] hover:bg-[#ececee] transition-colors rounded-xl px-4 py-2.5 flex flex-col justify-center cursor-pointer min-h-[64px]"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <span className="text-slate-900 text-xs font-extrabold font-['Source_Sans_3',sans-serif] leading-tight select-none">
            What can we help you with?
          </span>
          <div className="pt-1 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 overflow-hidden flex-1">
              <Search className="w-4 h-4 text-[#020DA8] shrink-0" />
              <span
                className={`text-sm sm:text-base font-semibold font-['Source_Sans_3',sans-serif] truncate ${
                  selectedPracticeLabel ? 'text-gray-900' : 'text-slate-500'
                }`}
              >
                {selectedPracticeLabel || 'Choose a legal service'}
              </span>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-[#8C6517] shrink-0 transition-transform duration-200 ${
                isDropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </div>

          {/* Interactive Dropdown List */}
          {isDropdownOpen && (
            <div className="absolute left-0 right-0 top-[calc(100%+8px)] bg-white rounded-xl shadow-2xl border border-slate-200 py-2 z-50 max-h-64 overflow-y-auto custom-scrollbar animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Practice Areas
              </div>
              {practiceOptions.map((pa) => {
                const isSelected = practice === pa.slug || practice === pa.name;
                return (
                  <div
                    key={pa.slug}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectPractice(pa.slug);
                    }}
                    className={`px-3.5 py-2 text-sm font-['Source_Sans_3',sans-serif] flex items-center justify-between cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-blue-50 text-[#020DA8] font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{pa.name}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#020DA8]" />}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Field 2: Where do you need us? */}
        <div className="flex-1 bg-[#F4F4F5] hover:bg-[#ececee] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#020DA8]/20 transition-all rounded-xl px-4 py-2.5 flex flex-col justify-center min-h-[64px]">
          <label
            htmlFor="hero-location-input"
            className="text-slate-900 text-xs font-extrabold font-['Source_Sans_3',sans-serif] leading-tight select-none block"
          >
            Where do you need us?
          </label>
          <div className="pt-1 flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#020DA8] shrink-0" />
            <input
              id="hero-location-input"
              type="text"
              placeholder="Town, city or postcode"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-transparent text-sm sm:text-base font-semibold font-['Source_Sans_3',sans-serif] text-slate-900 placeholder:text-slate-500 placeholder:font-medium focus:outline-none"
            />
          </div>
        </div>

        {/* Field 3: Find my solicitor Button */}
        <button
          type="submit"
          className="h-14 md:h-16 px-6 bg-[#020DA8] hover:bg-[#001cd9] text-white text-sm sm:text-base font-extrabold font-['Source_Sans_3',sans-serif] rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
        >
          <span>{searchBtnText}</span>
          <ArrowRight className="w-4 h-4 text-white" />
        </button>
      </form>

      {/* Popular Searches Row */}
      <div className="w-full pt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3 text-sm font-['Inter',sans-serif]">
        <span className="text-white font-medium text-sm">Popular:</span>
        {tagsToRender.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => handleQuickTagClick(tag)}
            className="px-4 py-1.5 bg-white/20 hover:bg-white/30 active:scale-95 text-white text-xs sm:text-sm font-medium rounded-full border border-white/30 backdrop-blur-[2px] transition-all cursor-pointer"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};
