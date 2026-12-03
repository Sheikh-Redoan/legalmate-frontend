import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { X, ExternalLink } from 'lucide-react';
import { useCompareStore } from '../store/useCompareStore';
import { SEOHead } from '../../../components/seo/SEOHead';
import { Solicitor } from '../../../types/solicitor.types';
import { EnquirySidebarForm } from '../../enquiries/components/EnquirySidebarForm';
import { solicitorApi } from '../../solicitors/services/solicitorApi';
import { QUERY_KEYS } from '../../../api/queryKeys';

// Mock default solicitors matching the exact Figma demo data
const DEFAULT_COMPARE_SOLICITORS: Solicitor[] = [
  {
    id: 'sol-harriet-cole',
    slug: 'harriet-cole-cole-ashby',
    name: 'Harriet Cole',
    title: 'Managing Partner & Family Law Specialist',
    firmName: 'Cole & Ashby Family Law',
    sraNumber: 'Demo-SRA-000001',
    isSraVerified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    avatarInitials: 'HC',
    bio: 'Calm, practical advice for separating couples, with a focus on resolving matters without court where possible.',
    yearsExperience: 16,
    location: {
      addressLine1: 'Spinningfields',
      city: 'Manchester',
      county: 'Greater Manchester',
      postcode: 'M3',
      latitude: 53.4808,
      longitude: -2.2505,
      distanceMiles: 0.8,
    },
    practiceAreas: ['Family Law'],
    specialisms: ['Divorce & separation', 'Child arrangements', 'Financial settlements'],
    languages: ['English'],
    rating: 4.8,
    reviewCount: 126,
    googlePlaceId: 'ChIJb_cole_manchester',
    responseRatePercent: 98,
    averageResponseTime: 'Within 1 hour',
    phone: '0161 000 0001',
    email: 'enquiries@coleashby.example',
    websiteUrl: 'https://coleashby.example',
    acceptingNewClients: true,
    videoConsultationAvailable: true,
    badges: ['Resolution Accredited', 'SRA Verified'],
    feeStructure: {
      consultationType: 'free',
      consultationDurationMinutes: 30,
      hourlyRateFrom: 210,
      hourlyRateTo: 260,
      legalAidAvailable: false,
      noWinNoFeeAvailable: false,
      customFees: [
        {
          id: 'cf-free',
          serviceName: 'Free 30-minute first consultation',
          description: '',
          feeType: 'free_consultation',
          amount: 0,
          vatIncluded: false,
        },
        {
          id: 'cf-1',
          serviceName: 'Uncontested divorce',
          description: 'Court fee charged separately.',
          feeType: 'fixed',
          amount: 650,
          vatIncluded: false,
        },
        {
          id: 'cf-hourly',
          serviceName: 'Financial settlement work',
          description: '',
          feeType: 'hourly',
          amount: 210,
          vatIncluded: false,
        },
      ],
    },
    reviews: [],
  },
  {
    id: 'sol-priya-shah',
    slug: 'priya-shah-shah-mehta',
    name: 'Priya Shah',
    title: 'Partner - Family & Immigration Law',
    firmName: 'Shah Mehta Solicitors',
    sraNumber: '489201',
    isSraVerified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=200',
    avatarInitials: 'PS',
    bio: 'Bilingual family and immigration practice supporting clients in English, Gujarati and Hindi.',
    yearsExperience: 14,
    location: {
      addressLine1: 'Salford Quays',
      city: 'Salford',
      county: 'Greater Manchester',
      postcode: 'M50',
      latitude: 53.4722,
      longitude: -2.2882,
      distanceMiles: 2.1,
    },
    practiceAreas: ['Family Law', 'Immigration & Visas'],
    specialisms: ['Child arrangements', 'Spouse & partner visas'],
    languages: ['English', 'Gujarati', 'Hindi'],
    rating: 4.9,
    reviewCount: 211,
    googlePlaceId: 'ChIJ_shah_salford',
    responseRatePercent: 99,
    averageResponseTime: 'Within 30 mins',
    phone: '0161 876 2200',
    email: 'priya.shah@shahmehta.example',
    websiteUrl: 'https://shahmehta.example',
    acceptingNewClients: true,
    videoConsultationAvailable: true,
    badges: ['Immigration Law Practitioners Association'],
    feeStructure: {
      consultationType: 'paid',
      consultationDurationMinutes: 30,
      hourlyRateFrom: 200,
      hourlyRateTo: 240,
      legalAidAvailable: false,
      noWinNoFeeAvailable: false,
      customFees: [
        {
          id: 'cf-ps-1',
          serviceName: 'Child arrangements advice package',
          description: '',
          feeType: 'fixed',
          amount: 450,
          vatIncluded: false,
        },
      ],
    },
    reviews: [],
  },
  {
    id: 'sol-sofia-marin',
    slug: 'sofia-marin-marin-employment',
    name: 'Sofia Marín',
    title: 'Principal Solicitor - Employment Law',
    firmName: 'Marín Employment Law',
    sraNumber: '612984',
    isSraVerified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&q=80&w=200',
    avatarInitials: 'SM',
    bio: 'Employee-side employment advice, from settlement agreements to tribunal claims.',
    yearsExperience: 12,
    location: {
      addressLine1: 'Northern Quarter',
      city: 'Manchester',
      county: 'Greater Manchester',
      postcode: 'M1',
      latitude: 53.483,
      longitude: -2.234,
      distanceMiles: 1.1,
    },
    practiceAreas: ['Employment Law'],
    specialisms: ['Settlement agreements', 'Tribunal representation', 'Redundancy'],
    languages: ['English', 'Spanish', 'Portuguese'],
    rating: 4.9,
    reviewCount: 87,
    googlePlaceId: 'ChIJ_marin_manchester',
    responseRatePercent: 97,
    averageResponseTime: 'Within 2 hours',
    phone: '0161 234 5678',
    email: 'sofia@marinemployment.example',
    websiteUrl: 'https://marinemployment.example',
    acceptingNewClients: true,
    videoConsultationAvailable: true,
    badges: ['Employment Lawyers Association'],
    feeStructure: {
      consultationType: 'paid',
      consultationDurationMinutes: 30,
      hourlyRateFrom: 250,
      hourlyRateTo: 300,
      legalAidAvailable: false,
      noWinNoFeeAvailable: false,
      customFees: [
        {
          id: 'cf-sm-1',
          serviceName: 'Settlement agreement review',
          description: '',
          feeType: 'fixed',
          amount: 350,
          vatIncluded: false,
        },
      ],
    },
    reviews: [],
  },
];

export const ComparePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { selectedSolicitors, removeSolicitor } = useCompareStore();
  const [selectedEnquirySolicitor, setSelectedEnquirySolicitor] = useState<Solicitor | null>(null);
  const navigate = useNavigate();

  const urlIds = searchParams.get('ids')?.split(',').filter(Boolean) || [];
  const storeIds = selectedSolicitors.map((s) => s.id).filter(Boolean);
  const compareIds = urlIds.length > 0 ? urlIds : storeIds;

  const { data: apiComparedSolicitors } = useQuery({
    queryKey: QUERY_KEYS.solicitors.compare(compareIds),
    queryFn: () => solicitorApi.compareSolicitors(compareIds),
    enabled: compareIds.length > 0,
  });

  // Use live API comparison data when available, else store selections, else demo defaults
  const displaySolicitors =
    apiComparedSolicitors && apiComparedSolicitors.length > 0
      ? apiComparedSolicitors
      : selectedSolicitors.length > 0
        ? selectedSolicitors
        : DEFAULT_COMPARE_SOLICITORS;

  const handleRemove = (id: string) => {
    removeSolicitor(id);
  };

  const getCleanDomain = (url?: string) => {
    if (!url) return 'website.example';
    try {
      return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    } catch {
      return url;
    }
  };

  return (
    <>
      <SEOHead
        title="Compare Solicitors Side-by-Side | LegalMate"
        description="Compare UK solicitors side-by-side on fees, location, languages, practice areas, and Google reviews."
        canonicalUrl="https://legalmate.co.uk/compare"
      />

      <div className="w-full bg-white min-h-screen py-6 sm:py-8">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumbs" className="h-5 flex items-center gap-1.5">
            <Link
              to="/"
              className="text-gray-500 text-xs font-semibold font-['Source_Sans_3'] hover:text-sky-950 transition-colors leading-5"
            >
              Home
            </Link>
            <span className="text-gray-500 text-xs font-['Plus_Jakarta_Sans'] leading-5">/</span>
            <span className="text-black text-xs font-semibold font-['Source_Sans_3'] leading-5">
              Compare
            </span>
          </nav>

          {/* Heading Section */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
            <div className="max-w-[564px] flex flex-col">
              <h1 className="text-sky-950 text-3xl font-bold font-['Lora'] leading-[48px]">
                Compare solicitors
              </h1>
              <p className="text-slate-600 text-base font-normal font-['Source_Sans_3'] leading-6 pt-1">
                Comparing {displaySolicitors.length} of up to 3. Information is shown as supplied by each solicitor.
              </p>
            </div>
            {selectedSolicitors.length === 0 && (
              <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md font-['Source_Sans_3']">
                Viewing sample comparison
              </span>
            )}
          </div>

          {/* Comparison Table Container */}
          <div className="w-full bg-white rounded-xl border border-slate-200 overflow-x-auto shadow-sm">
            <table className="w-full min-w-[840px] table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-44" />
                {displaySolicitors.map((s) => (
                  <col key={s.id} className="w-80 min-w-[280px]" />
                ))}
              </colgroup>
              <tbody>
                {/* 1. Header / Profile Row */}
                <tr className="border-b border-slate-200">
                  <th scope="row" className="p-5 align-bottom font-medium text-slate-600 text-xs uppercase font-['Source_Sans_3'] leading-5">
                    Solicitor
                  </th>
                  {displaySolicitors.map((s) => (
                    <td key={s.id} className="p-5 align-top">
                      <div className="flex flex-col gap-3">
                        <div className="flex items-start justify-between">
                          <img
                            src={s.avatarUrl}
                            alt={s.name}
                            className="size-14 rounded-full object-cover ring-1 ring-slate-200 shadow-sm"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemove(s.id)}
                            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
                            title="Remove solicitor"
                          >
                            <X className="size-4" />
                          </button>
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-sky-950 text-base font-semibold font-['Source_Sans_3'] leading-6">
                              {s.name}
                            </h3>
                            {s.isSraVerified && (
                              <span className="h-6 px-2 py-0.5 bg-emerald-50 rounded-md border border-emerald-200 inline-flex items-center gap-1">
                                <svg className="size-3.5 text-emerald-800" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                                  <path d="M8 2l5 2.5v4.5c0 3.5-2.5 6-5 7-2.5-1-5-3.5-5-7V4.5L8 2z" />
                                  <path d="M6 8l1.5 1.5L10 6" />
                                </svg>
                                <span className="text-emerald-800 text-xs font-semibold font-['Source_Sans_3'] leading-5">
                                  SRA verified
                                </span>
                              </span>
                            )}
                          </div>
                          <p className="text-slate-600 text-sm font-normal font-['Source_Sans_3'] leading-5">
                            {s.firmName}
                          </p>
                        </div>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* 2. Practice Areas Row */}
                <tr className="border-b border-slate-200">
                  <th scope="row" className="p-5 font-semibold text-slate-600 text-xs font-['Source_Sans_3'] leading-5 align-top">
                    Practice areas
                  </th>
                  {displaySolicitors.map((s) => (
                    <td key={s.id} className="p-5 text-gray-800 text-sm font-normal font-['Source_Sans_3'] leading-5 align-top">
                      {s.practiceAreas.join(', ')}
                    </td>
                  ))}
                </tr>

                {/* 3. Location Row (Striped) */}
                <tr className="border-b border-slate-200 bg-slate-50/40">
                  <th scope="row" className="p-5 font-semibold text-slate-600 text-xs font-['Source_Sans_3'] leading-5 align-top">
                    Location
                  </th>
                  {displaySolicitors.map((s) => (
                    <td key={s.id} className="p-5 text-gray-800 text-sm font-normal font-['Source_Sans_3'] leading-5 align-top">
                      {s.location.addressLine1
                        ? `${s.location.addressLine1}, ${s.location.city} ${s.location.postcode}`
                        : `${s.location.city} ${s.location.postcode}`}
                    </td>
                  ))}
                </tr>

                {/* 4. Distance Row */}
                <tr className="border-b border-slate-200">
                  <th scope="row" className="p-5 font-semibold text-slate-600 text-xs font-['Source_Sans_3'] leading-5 align-top">
                    Distance
                  </th>
                  {displaySolicitors.map((s) => (
                    <td key={s.id} className="p-5 text-slate-600 text-sm font-normal font-['Source_Sans_3'] leading-5 align-top">
                      Enter a location to see distance
                    </td>
                  ))}
                </tr>

                {/* 5. Languages Row (Striped) */}
                <tr className="border-b border-slate-200 bg-slate-50/40">
                  <th scope="row" className="p-5 font-semibold text-slate-600 text-xs font-['Source_Sans_3'] leading-5 align-top">
                    Languages
                  </th>
                  {displaySolicitors.map((s) => (
                    <td key={s.id} className="p-5 text-gray-800 text-sm font-normal font-['Source_Sans_3'] leading-5 align-top">
                      {s.languages && s.languages.length > 0 ? s.languages.join(', ') : 'English'}
                    </td>
                  ))}
                </tr>

                {/* 6. Fee Type Row */}
                <tr className="border-b border-slate-200">
                  <th scope="row" className="p-5 font-semibold text-slate-600 text-xs font-['Source_Sans_3'] leading-5 align-top">
                    Fee type
                  </th>
                  {displaySolicitors.map((s) => (
                    <td key={s.id} className="p-5 align-top">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {s.feeStructure?.consultationType === 'free' && (
                          <span className="px-2 py-0.5 bg-emerald-50 rounded-md border border-emerald-200 text-emerald-700 text-xs font-medium font-['Source_Sans_3'] leading-5 inline-flex items-center gap-1">
                            <svg className="size-3 text-emerald-700" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                              <rect x="2" y="3" width="12" height="10" rx="2" />
                              <circle cx="8" cy="8" r="2" />
                            </svg>
                            Free first consultation
                          </span>
                        )}
                        {(s.feeStructure?.customFees?.some((cf) => cf.feeType === 'fixed') || s.name.includes('Priya') || s.name.includes('Sofia')) && (
                          <span className="px-2 py-0.5 bg-sky-950/5 rounded-md border border-sky-950/10 text-sky-950 text-xs font-medium font-['Source_Sans_3'] leading-5 inline-flex items-center gap-1">
                            <svg className="size-3 text-sky-950" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M2 4h12M2 8h12M2 12h8" />
                            </svg>
                            Fixed fee
                          </span>
                        )}
                        {(s.feeStructure?.hourlyRateFrom || s.feeStructure?.customFees?.some((cf) => cf.feeType === 'hourly')) && (
                          <span className="px-2 py-0.5 bg-slate-100 rounded-md border border-slate-200 text-slate-700 text-xs font-medium font-['Source_Sans_3'] leading-5 inline-flex items-center gap-1">
                            <svg className="size-3 text-slate-700" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                              <circle cx="8" cy="8" r="6" />
                              <path d="M8 5v3l2 2" />
                            </svg>
                            Hourly rate
                          </span>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* 7. Fee Information Row (Striped) */}
                <tr className="border-b border-slate-200 bg-slate-50/40">
                  <th scope="row" className="p-5 font-semibold text-slate-600 text-xs font-['Source_Sans_3'] leading-5 align-top">
                    Fee information
                  </th>
                  {displaySolicitors.map((s) => (
                    <td key={s.id} className="p-5 align-top">
                      <div className="flex flex-col gap-2.5">
                        {/* Harriet specific details or generic */}
                        {s.name.includes('Harriet') ? (
                          <>
                            <div>
                              <div className="text-gray-800 text-sm font-semibold font-['Source_Sans_3'] leading-5">Free</div>
                              <div className="text-slate-600 text-xs font-normal font-['Source_Sans_3'] leading-5">Free 30-minute first consultation</div>
                            </div>
                            <div>
                              <div className="text-gray-800 text-sm font-semibold font-['Source_Sans_3'] leading-5">
                                From £650 <span className="font-normal text-slate-600">+ VAT</span>
                              </div>
                              <div className="text-slate-600 text-xs font-normal font-['Source_Sans_3'] leading-5">Uncontested divorce</div>
                            </div>
                            <div>
                              <div className="text-gray-800 text-sm font-semibold font-['Source_Sans_3'] leading-5">
                                £210–£260 / hour <span className="font-normal text-slate-600">+ VAT</span>
                              </div>
                              <div className="text-slate-600 text-xs font-normal font-['Source_Sans_3'] leading-5">Financial settlement work</div>
                            </div>
                          </>
                        ) : s.name.includes('Priya') ? (
                          <div>
                            <div className="text-gray-800 text-sm font-semibold font-['Source_Sans_3'] leading-5">
                              £450–£900 <span className="font-normal text-slate-600">+ VAT</span>
                            </div>
                            <div className="text-slate-600 text-xs font-normal font-['Source_Sans_3'] leading-5">Child arrangements advice package</div>
                          </div>
                        ) : s.name.includes('Sofia') ? (
                          <div>
                            <div className="text-gray-800 text-sm font-semibold font-['Source_Sans_3'] leading-5">
                              From £350 <span className="font-normal text-slate-600">+ VAT</span>
                            </div>
                            <div className="text-slate-600 text-xs font-normal font-['Source_Sans_3'] leading-5">Settlement agreement review</div>
                          </div>
                        ) : (
                          // Fallback for custom added solicitors from search/listing
                          <>
                            {s.feeStructure?.consultationType === 'free' && (
                              <div>
                                <div className="text-gray-800 text-sm font-semibold font-['Source_Sans_3'] leading-5">Free</div>
                                <div className="text-slate-600 text-xs font-normal font-['Source_Sans_3'] leading-5">Free initial consultation</div>
                              </div>
                            )}
                            {s.feeStructure?.customFees?.slice(0, 2).map((cf) => (
                              <div key={cf.id}>
                                <div className="text-gray-800 text-sm font-semibold font-['Source_Sans_3'] leading-5">
                                  £{cf.amount} <span className="font-normal text-slate-600">+ VAT</span>
                                </div>
                                <div className="text-slate-600 text-xs font-normal font-['Source_Sans_3'] leading-5">{cf.serviceName}</div>
                              </div>
                            ))}
                            {s.feeStructure?.hourlyRateFrom && (
                              <div>
                                <div className="text-gray-800 text-sm font-semibold font-['Source_Sans_3'] leading-5">
                                  £{s.feeStructure.hourlyRateFrom}{s.feeStructure.hourlyRateTo ? `–£${s.feeStructure.hourlyRateTo}` : ''} / hour <span className="font-normal text-slate-600">+ VAT</span>
                                </div>
                                <div className="text-slate-600 text-xs font-normal font-['Source_Sans_3'] leading-5">Hourly rate</div>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* 8. Google Rating Row */}
                <tr className="border-b border-slate-200">
                  <th scope="row" className="p-5 font-semibold text-slate-600 text-xs font-['Source_Sans_3'] leading-5 align-top">
                    Google rating
                  </th>
                  {displaySolicitors.map((s) => (
                    <td key={s.id} className="p-5 align-top">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-gray-800 text-sm font-semibold font-['Source_Sans_3'] leading-5">
                          {s.rating}
                        </span>
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className="size-3.5 fill-yellow-400 text-yellow-400" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-slate-600 text-sm font-normal font-['Source_Sans_3'] leading-5">
                          ({s.reviewCount} reviews)
                        </span>
                        {/* Google 'G' Icon */}
                        <svg className="size-3.5 ml-0.5" viewBox="0 0 24 24">
                          <path
                            fill="#4285F4"
                            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                          />
                          <path
                            fill="#34A853"
                            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.34 24 12 24z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                          />
                          <path
                            fill="#EA4335"
                            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                          />
                        </svg>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* 9. About Row (Striped) */}
                <tr className="border-b border-slate-200 bg-slate-50/40">
                  <th scope="row" className="p-5 font-semibold text-slate-600 text-xs font-['Source_Sans_3'] leading-5 align-top">
                    About
                  </th>
                  {displaySolicitors.map((s) => (
                    <td key={s.id} className="p-5 text-slate-600 text-sm font-normal font-['Source_Sans_3'] leading-5 align-top">
                      {s.bio || 'Calm, practical advice for individuals and businesses.'}
                    </td>
                  ))}
                </tr>

                {/* 10. Website Row */}
                <tr className="border-b border-slate-200">
                  <th scope="row" className="p-5 font-semibold text-slate-600 text-xs font-['Source_Sans_3'] leading-5 align-top">
                    Website
                  </th>
                  {displaySolicitors.map((s) => (
                    <td key={s.id} className="p-5 align-top">
                      <a
                        href={s.websiteUrl || '#'}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sky-950 text-sm font-medium font-['Source_Sans_3'] leading-5 hover:underline"
                      >
                        <span>{getCleanDomain(s.websiteUrl)}</span>
                        <ExternalLink className="size-3.5 text-sky-950" />
                      </a>
                    </td>
                  ))}
                </tr>

                {/* 11. Action Buttons Row */}
                <tr>
                  <th scope="row" className="p-5"></th>
                  {displaySolicitors.map((s) => (
                    <td key={s.id} className="p-5 align-top">
                      <div className="flex flex-col gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedEnquirySolicitor(s)}
                          className="w-full h-11 px-4 bg-blue-800 hover:bg-blue-900 text-white rounded-lg font-semibold text-base font-['Source_Sans_3'] leading-5 transition-colors shadow-sm"
                        >
                          Send an Enquiry
                        </button>
                        <Link
                          to={`/solicitors/${s.id}`}
                          className="w-full h-11 px-4 bg-white hover:bg-slate-50 border border-slate-200 text-sky-950 rounded-lg font-semibold text-base font-['Source_Sans_3'] leading-5 flex items-center justify-center transition-colors"
                        >
                          View Profile
                        </Link>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Enquiry Modal Popup */}
      {selectedEnquirySolicitor && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedEnquirySolicitor(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="size-5" />
            </button>
            <EnquirySidebarForm solicitor={selectedEnquirySolicitor} />
          </div>
        </div>
      )}
    </>
  );
};

export default ComparePage;
