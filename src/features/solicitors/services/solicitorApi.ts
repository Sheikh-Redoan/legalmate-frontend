import { apiClient } from '../../../api/axiosClient';
import { includeLocationResult } from '../../../utils/searchDistance';
import { ENDPOINTS } from '../../../api/endpoints';
import { Solicitor, SolicitorFilterParams } from '../../../types/solicitor.types';

export const MOCK_SOLICITORS: Solicitor[] = [
  {
    id: 'sol-1',
    slug: 'harriet-cole-cole-ashby',
    name: 'Harriet Cole',
    title: 'Managing Partner & Family Law Specialist',
    firmName: 'Cole & Ashby Family Law',
    sraNumber: 'Demo-SRA-000001',
    isSraVerified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    avatarInitials: 'HC',
    bio: 'Calm, practical advice for separating couples, with a focus on resolving matters without court where possible.\n\nHarriet leads a small family team advising on divorce, finances and arrangements for children. The firm offers a free initial call so clients can understand their options before committing to any work.',
    yearsExperience: 16,
    location: {
      addressLine1: 'Demo address, Spinningfields',
      city: 'Manchester',
      county: 'Greater Manchester',
      postcode: 'M3',
      latitude: 53.4808,
      longitude: -2.2505,
      distanceMiles: 0.8,
    },
    practiceAreas: ['Family Law'],
    specialisms: ['Divorce & separation', 'Child arrangements', 'Financial settlements'],
    languages: ['English', 'French'],
    rating: 4.8,
    reviewCount: 126,
    googlePlaceId: 'ChIJb_cole_manchester',
    responseRatePercent: 98,
    averageResponseTime: 'Within 1 hour',
    phone: '0161 000 0001',
    email: 'enquiries@coleashby.example',
    websiteUrl: 'https://coleashby.co.uk',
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
    reviews: [
      {
        id: 'rev-1',
        authorName: 'Demo reviewer A.',
        rating: 5,
        relativeTime: '2 months ago · via Google',
        text: 'Explained every step clearly and kept us updated throughout. We always knew what would happen next.',
      },
      {
        id: 'rev-2',
        authorName: 'Demo reviewer B.',
        rating: 5,
        relativeTime: '4 months ago · via Google',
        text: 'Very approachable and honest about costs from the outset.',
      },
      {
        id: 'rev-3',
        authorName: 'Demo reviewer C.',
        rating: 4,
        relativeTime: '6 months ago · via Google',
        text: 'Helpful advice. Responses were occasionally slower during busy periods, but the outcome was good.',
      },
    ],
  },
  {
    id: 'sol-2',
    slug: 'daniel-okafor-northbridge',
    name: 'Daniel Okafor',
    title: 'Senior Solicitor - Family & Private Client',
    firmName: 'Northbridge Legal',
    sraNumber: '612844',
    isSraVerified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    avatarInitials: 'DO',
    bio: 'Family and private client solicitor helping clients plan ahead and through significant life changes.',
    yearsExperience: 11,
    location: {
      addressLine1: 'Didsbury',
      city: 'Manchester',
      county: 'Greater Manchester',
      postcode: 'M20 2AB',
      latitude: 53.4158,
      longitude: -2.2307,
      distanceMiles: 4.5,
    },
    practiceAreas: ['Family Law', 'Wills, Trusts & Probate'],
    specialisms: ['Divorce & separation', 'Prenuptial agreements', 'Wills'],
    languages: ['English', 'Spanish'],
    rating: 4.6,
    reviewCount: 58,
    googlePlaceId: 'ChIJm_okafor_manc',
    responseRatePercent: 96,
    averageResponseTime: 'Within 2 hours',
    phone: '0161 445 8890',
    email: 'daniel@northbridgelegal.co.uk',
    websiteUrl: 'https://northbridgelegal.co.uk',
    acceptingNewClients: true,
    videoConsultationAvailable: true,
    badges: ['Law Society Family Law'],
    feeStructure: {
      consultationType: 'paid',
      consultationFee: 100,
      consultationDurationMinutes: 30,
      hourlyRateFrom: 185,
      hourlyRateTo: 185,
      legalAidAvailable: false,
      noWinNoFeeAvailable: false,
      customFees: [
        {
          id: 'cf-2',
          serviceName: 'Standard hourly rate',
          description: 'Hourly rate billed in 6-minute increments.',
          feeType: 'hourly',
          amount: 185,
          vatIncluded: false,
        },
      ],
    },
    reviews: [
      {
        id: 'rev-2',
        authorName: 'Rohan Patel',
        rating: 4.6,
        relativeTime: '3 days ago',
        text: 'Daniel handled our prenuptial agreement efficiently and with great commercial sense.',
      },
    ],
  },
  {
    id: 'sol-3',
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
      postcode: 'M50 3UB',
      latitude: 53.4722,
      longitude: -2.2882,
      distanceMiles: 2.1,
    },
    practiceAreas: ['Family Law', 'Immigration & Visas', 'Immigration Law'],
    specialisms: ['Child arrangements', 'Spouse & partner visas'],
    languages: ['English', 'Gujarati', 'Hindi'],
    rating: 4.9,
    reviewCount: 211,
    googlePlaceId: 'ChIJ_shah_salford',
    responseRatePercent: 99,
    averageResponseTime: 'Within 30 mins',
    phone: '0161 876 2200',
    email: 'priya.shah@shahmehta.co.uk',
    websiteUrl: 'https://shahmehta.co.uk',
    acceptingNewClients: true,
    videoConsultationAvailable: true,
    badges: ['Immigration Law Practitioners Association'],
    feeStructure: {
      consultationType: 'free',
      consultationDurationMinutes: 20,
      hourlyRateFrom: 200,
      hourlyRateTo: 240,
      legalAidAvailable: false,
      noWinNoFeeAvailable: false,
      customFees: [
        {
          id: 'cf-3',
          serviceName: 'Child arrangements advice package',
          description: 'Comprehensive fixed advice package and court documentation preparation.',
          feeType: 'fixed',
          amount: 450,
          vatIncluded: false,
        },
      ],
    },
    reviews: [
      {
        id: 'rev-3',
        authorName: 'Amina Begum',
        rating: 5,
        relativeTime: '1 week ago',
        text: 'Priya handled our spouse visa and child custody matters with immense empathy.',
      },
    ],
  },
  {
    id: 'sol-4',
    slug: 'tom-reilly-reilly-hart',
    name: 'Tom Reilly',
    title: 'Senior Partner - Corporate & Financial Remedy',
    firmName: 'Reilly Hart LLP',
    sraNumber: '392019',
    isSraVerified: false,
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
    avatarInitials: 'TR',
    bio: 'Advises on complex financial settlements, including where business assets are involved.',
    yearsExperience: 20,
    location: {
      addressLine1: 'King Street',
      city: 'Manchester',
      county: 'Greater Manchester',
      postcode: 'M2 4LQ',
      latitude: 53.4815,
      longitude: -2.2451,
      distanceMiles: 0.5,
    },
    practiceAreas: ['Commercial Law', 'Family Law', 'Commercial & Corporate'],
    specialisms: ['Financial settlements', 'Shareholder agreements'],
    languages: ['English'],
    rating: 0,
    reviewCount: 0,
    googlePlaceId: '',
    responseRatePercent: 90,
    averageResponseTime: 'Within 4 hours',
    phone: '0161 832 9900',
    email: 'tom.reilly@reillyhart.co.uk',
    websiteUrl: 'https://reillyhart.co.uk',
    acceptingNewClients: true,
    videoConsultationAvailable: true,
    badges: [],
    feeStructure: {
      consultationType: 'paid',
      consultationFee: 150,
      consultationDurationMinutes: 45,
      hourlyRateFrom: 280,
      hourlyRateTo: 350,
      legalAidAvailable: false,
      noWinNoFeeAvailable: false,
      customFees: [],
    },
    reviews: [],
  },
  {
    id: 'sol-2',
    slug: 'marcus-sterling-sterling-conveyancing',
    name: 'Marcus Sterling',
    title: 'Managing Conveyancing Solicitor',
    firmName: 'Sterling Legal Property Group',
    sraNumber: '612844',
    isSraVerified: true,
    avatarInitials: 'MS',
    bio: 'Marcus has handled over 3,000 residential and commercial property transactions across England and Wales. Specialising in leasehold extensions, new builds, and equity release, Sterling Legal offers clear fixed conveyancing quotes with a dedicated online progress tracking portal.',
    yearsExperience: 14,
    location: {
      addressLine1: '88 Deansgate',
      addressLine2: 'City Centre',
      city: 'Manchester',
      county: 'Greater Manchester',
      postcode: 'M3 2ER',
      latitude: 53.4812,
      longitude: -2.2472,
      distanceMiles: 4.8,
    },
    practiceAreas: ['Conveyancing & Property', 'Landlord & Tenant'],
    specialisms: ['Freehold House Purchase', 'Leasehold Flats', 'Remortgage & Equity Transfer', 'Lease Extensions'],
    languages: ['English', 'Punjabi', 'Urdu'],
    rating: 4.8,
    reviewCount: 112,
    googlePlaceId: 'ChIJm_sterling_manc',
    responseRatePercent: 96,
    averageResponseTime: 'Within 2 hours',
    phone: '0161 834 9910',
    email: 'm.sterling@sterlingpropertylaw.co.uk',
    websiteUrl: 'https://sterlingpropertylaw.co.uk',
    acceptingNewClients: true,
    videoConsultationAvailable: true,
    badges: ['Conveyancing Quality Scheme (CQS)'],
    feeStructure: {
      consultationType: 'free',
      consultationDurationMinutes: 20,
      hourlyRateFrom: 180,
      hourlyRateTo: 220,
      legalAidAvailable: false,
      noWinNoFeeAvailable: false,
      customFees: [
        {
          id: 'cf-4',
          serviceName: 'Freehold Residential Purchase (up to £500k)',
          description: 'Full legal conveyancing fee, ID verification, title checks and SDLT submission.',
          feeType: 'fixed',
          amount: 895,
          vatIncluded: false,
        },
        {
          id: 'cf-5',
          serviceName: 'Residential Property Sale (Freehold)',
          description: 'Full legal work from contract drafting through redemption and completion.',
          feeType: 'fixed',
          amount: 795,
          vatIncluded: false,
        },
        {
          id: 'cf-6',
          serviceName: 'Standard Remortgage Legal Work',
          description: 'Lender instruction, mortgage redemption, and Land Registry deed registration.',
          feeType: 'fixed',
          amount: 450,
          vatIncluded: false,
        },
      ],
    },
    reviews: [
      {
        id: 'rev-4',
        authorName: 'Rohan Patel',
        rating: 5,
        relativeTime: '3 days ago',
        text: 'Marcus completed our house purchase in under 6 weeks. Clear communication at every milestone with zero hidden surprises.',
      },
      {
        id: 'rev-5',
        authorName: 'Claire O’Connor',
        rating: 4.7,
        relativeTime: '2 months ago',
        text: 'Reliable CQS conveyancer in Manchester. The online tracking made the entire chain process stress-free.',
      },
    ],
  },
  {
    id: 'sol-3',
    slug: 'amina-begum-apex-employment',
    name: 'Amina Begum',
    title: 'Senior Employment Counsel',
    firmName: 'Apex Employment Law Chambers',
    sraNumber: '489201',
    isSraVerified: true,
    avatarInitials: 'AB',
    bio: 'Amina is a dedicated employment solicitor championing fair workplaces. She routinely advises senior executives, NHS clinicians, and corporate employees on settlement agreements, constructive dismissal, and whistleblowing protections.',
    yearsExperience: 12,
    location: {
      addressLine1: 'Colmore Gate, 2-6 Colmore Row',
      city: 'Birmingham',
      county: 'West Midlands',
      postcode: 'B3 2QD',
      latitude: 52.4831,
      longitude: -1.8988,
      distanceMiles: 8.5,
    },
    practiceAreas: ['Employment Law'],
    specialisms: ['Settlement Agreement Sign-Off', 'Unfair & Constructive Dismissal', 'Discrimination Claims', 'Redundancy Counsel'],
    languages: ['English', 'Bengali', 'Hindi'],
    rating: 5.0,
    reviewCount: 34,
    googlePlaceId: 'ChIJ_amina_bham',
    responseRatePercent: 100,
    averageResponseTime: 'Within 30 mins',
    phone: '0121 643 8812',
    email: 'amina@apexemployment.co.uk',
    websiteUrl: 'https://apexemployment.co.uk',
    acceptingNewClients: true,
    videoConsultationAvailable: true,
    badges: ['Employment Lawyers Association (ELA)'],
    feeStructure: {
      consultationType: 'free',
      consultationDurationMinutes: 30,
      hourlyRateFrom: 220,
      hourlyRateTo: 260,
      legalAidAvailable: false,
      noWinNoFeeAvailable: true,
      customFees: [
        {
          id: 'cf-7',
          serviceName: 'Settlement Agreement (Employer-Funded)',
          description: 'Independent legal advice on rights waiver; invoice billed directly to employer (usually £500+VAT).',
          feeType: 'fixed',
          amount: 500,
          vatIncluded: false,
        },
        {
          id: 'cf-8',
          serviceName: 'Tribunal Merit & Case Viability Assessment',
          description: 'Comprehensive case review, ACAS early conciliation advice and viability report.',
          feeType: 'fixed',
          amount: 450,
          vatIncluded: false,
        },
      ],
    },
    reviews: [
      {
        id: 'rev-6',
        authorName: 'Michael Turner',
        rating: 5,
        relativeTime: '1 week ago',
        text: 'Amina reviewed my redundancy settlement agreement within 24 hours and negotiated an additional severance month. Superb service.',
      },
      {
        id: 'rev-7',
        authorName: 'Fatima Al-Mansoor',
        rating: 5,
        relativeTime: '1 month ago',
        text: 'Compassionate and fiercely knowledgeable on employment law rights.',
      },
    ],
  },
  {
    id: 'sol-4',
    slug: 'charles-woodward-woodward-wills',
    name: 'Charles Woodward',
    title: 'Private Client Partner & TEP',
    firmName: 'Woodward & Croft Solicitors',
    sraNumber: '392019',
    isSraVerified: true,
    avatarInitials: 'CW',
    bio: 'Charles is a STEP-qualified private client practitioner with over two decades of experience in estate planning, inheritance tax mitigation, Lasting Powers of Attorney, and complex cross-border probate administrations.',
    yearsExperience: 22,
    location: {
      addressLine1: '14 Park Row',
      city: 'Leeds',
      county: 'West Yorkshire',
      postcode: 'LS1 5HD',
      latitude: 53.7997,
      longitude: -1.5491,
      distanceMiles: 12.0,
    },
    practiceAreas: ['Wills, Probate & Trusts'],
    specialisms: ['Standard & Trust Wills', 'Lasting Powers of Attorney (LPA)', 'Grant of Probate', 'Inheritance Tax Planning'],
    languages: ['English'],
    rating: 4.9,
    reviewCount: 62,
    googlePlaceId: 'ChIJ_charles_leeds',
    responseRatePercent: 94,
    averageResponseTime: 'Within 3 hours',
    phone: '0113 245 7701',
    email: 'c.woodward@woodwardcroft.co.uk',
    websiteUrl: 'https://woodwardcroft.co.uk',
    acceptingNewClients: true,
    videoConsultationAvailable: true,
    badges: ['STEP Accredited Trust & Estate Practitioner', 'Solicitors for the Elderly (SFE)'],
    feeStructure: {
      consultationType: 'free',
      consultationDurationMinutes: 20,
      hourlyRateFrom: 200,
      hourlyRateTo: 240,
      legalAidAvailable: false,
      noWinNoFeeAvailable: false,
      customFees: [
        {
          id: 'cf-9',
          serviceName: 'Single Standard Will',
          description: 'Drafting, execution instructions, and secure lifetime deed storage.',
          feeType: 'fixed',
          amount: 250,
          vatIncluded: false,
        },
        {
          id: 'cf-10',
          serviceName: 'Mirror Wills Package (Couples)',
          description: 'Pair of mirror wills including trust and guardianship provisions.',
          feeType: 'fixed',
          amount: 395,
          vatIncluded: false,
        },
        {
          id: 'cf-11',
          serviceName: 'Double Lasting Powers of Attorney (Property & Health)',
          description: 'Drafting, acting as certificate provider, and OPG registration assistance.',
          feeType: 'fixed',
          amount: 600,
          vatIncluded: false,
        },
      ],
    },
    reviews: [
      {
        id: 'rev-8',
        authorName: 'Peter Henderson',
        rating: 5,
        relativeTime: '2 weeks ago',
        text: 'Charles made the probate application after my father passed away straightforward and transparent. Clear pricing throughout.',
      },
    ],
  },
  {
    id: 'sol-5',
    slug: 'sophie-bennett-bristol-injury',
    name: 'Sophie Bennett',
    title: 'Senior Personal Injury & Negligence Litigator',
    firmName: 'Avon Legal Injury Advocates',
    sraNumber: '581903',
    isSraVerified: true,
    avatarInitials: 'SB',
    bio: 'Sophie specialises exclusively in serious personal injury, clinical negligence, and employer liability claims. Working primarily on a Conditional Fee Agreement (No Win No Fee), Sophie ensures injured claimants receive early rehabilitation and complete compensation.',
    yearsExperience: 11,
    location: {
      addressLine1: 'Prince Street',
      city: 'Bristol',
      county: 'Bristol',
      postcode: 'BS1 4PB',
      latitude: 51.4502,
      longitude: -2.5975,
      distanceMiles: 15.4,
    },
    practiceAreas: ['Personal Injury', 'Litigation & Dispute Resolution'],
    specialisms: ['Clinical Negligence', 'Workplace Accidents', 'Serious Road Traffic Collisions', 'No Win No Fee Claims'],
    languages: ['English', 'Spanish'],
    rating: 4.9,
    reviewCount: 42,
    googlePlaceId: 'ChIJ_sophie_bristol',
    responseRatePercent: 97,
    averageResponseTime: 'Within 2 hours',
    phone: '0117 929 1109',
    email: 'sophie@avonlegal.co.uk',
    websiteUrl: 'https://avonlegal.co.uk',
    acceptingNewClients: true,
    videoConsultationAvailable: true,
    badges: ['APIL Senior Litigator'],
    feeStructure: {
      consultationType: 'free',
      consultationDurationMinutes: 45,
      hourlyRateFrom: 210,
      hourlyRateTo: 250,
      legalAidAvailable: false,
      noWinNoFeeAvailable: true,
      customFees: [
        {
          id: 'cf-12',
          serviceName: 'Initial Case Assessment & Viability Review',
          description: 'Comprehensive medical record review and legal liability analysis.',
          feeType: 'free_consultation',
          amount: 0,
          vatIncluded: true,
        },
        {
          id: 'cf-13',
          serviceName: 'Conditional Fee Agreement (No Win No Fee)',
          description: 'Zero upfront legal fees. Success fee capped per legal guidelines upon successful damages recovery.',
          feeType: 'conditional_fee',
          amount: 0,
          vatIncluded: true,
        },
      ],
    },
    reviews: [
      {
        id: 'rev-9',
        authorName: 'James Bradley',
        rating: 5,
        relativeTime: '3 weeks ago',
        text: 'Sophie handled my workplace accident claim brilliantly. Kept me informed through every medical assessment.',
      },
    ],
  },
  {
    id: 'sol-6',
    slug: 'tariq-qureshi-qureshi-commercial',
    name: 'Tariq Qureshi',
    title: 'Managing Partner - Corporate & Commercial',
    firmName: 'Qureshi & Partners Commercial Law',
    sraNumber: '420199',
    isSraVerified: true,
    avatarInitials: 'TQ',
    bio: 'Tariq advises UK startups, SMEs, and growth-stage companies on shareholder structures, commercial contract drafting, commercial lease acquisitions, and intellectual property licensing. With extensive City and regional experience, Tariq delivers sharp, commercially pragmatic counsel.',
    yearsExperience: 18,
    location: {
      addressLine1: '10 Fenchurch Avenue',
      addressLine2: 'City of London',
      city: 'London',
      county: 'Greater London',
      postcode: 'EC3M 5BN',
      latitude: 51.5123,
      longitude: -0.0815,
      distanceMiles: 1.5,
    },
    practiceAreas: ['Commercial & Corporate', 'Landlord & Tenant'],
    specialisms: ['Shareholders Agreements', 'Commercial Lease Negotiation', 'Terms of Business & SaaS Contracts', 'Mergers & Acquisitions'],
    languages: ['English', 'Arabic', 'Urdu'],
    rating: 5.0,
    reviewCount: 56,
    googlePlaceId: 'ChIJ_tariq_london',
    responseRatePercent: 99,
    averageResponseTime: 'Within 45 mins',
    phone: '020 3887 9000',
    email: 'tariq@qureshicommercial.co.uk',
    websiteUrl: 'https://qureshicommercial.co.uk',
    acceptingNewClients: true,
    videoConsultationAvailable: true,
    badges: ['Law Society Accredited', 'Chambers UK Recommended'],
    feeStructure: {
      consultationType: 'paid',
      consultationFee: 150,
      consultationDurationMinutes: 45,
      hourlyRateFrom: 275,
      hourlyRateTo: 350,
      legalAidAvailable: false,
      noWinNoFeeAvailable: false,
      customFees: [
        {
          id: 'cf-14',
          serviceName: 'Comprehensive Shareholders Agreement',
          description: 'Drafting minority protection clauses, drag-along/tag-along rights and good/bad leaver terms.',
          feeType: 'fixed',
          amount: 1450,
          vatIncluded: false,
        },
        {
          id: 'cf-15',
          serviceName: 'Commercial Lease Review & Report on Title',
          description: 'Detailed analysis of tenant obligations, service charge caps, break clauses and repair liabilities.',
          feeType: 'fixed',
          amount: 1100,
          vatIncluded: false,
        },
      ],
    },
    reviews: [
      {
        id: 'rev-10',
        authorName: 'Simon Hayes (CEO, Fintech)',
        rating: 5,
        relativeTime: '2 weeks ago',
        text: 'Tariq has acted for our technology company across three seed rounds. Invaluable commercial acumen and lightning fast turnaround.',
      },
    ],
  },
];

export interface SolicitorSearchResult {
  omittedCount: number;
  items: Solicitor[];
  total: number;
  currentPage: number;
  lastPage: number;
  perPage: number;
}

interface ApiPracticeAreaRef {
  id: number;
  name: string;
  slug: string;
}

interface ApiSolicitorListItem {
  distance_miles?: number | null;
  latitude?: number | null;
  longitude?: number | null;
  id: number;
  name: string;
  firm_name: string;
  job_title: string;
  avatar: string | null;
  sra_number: string;
  is_verified: boolean;
  google_rating: number;
  google_reviews_count: number;
  show_google_rating: boolean;
  location: string;
  city: string;
  postcode: string;
  bio_snippet?: string;
  practice_areas: ApiPracticeAreaRef[];
  offers_free_consultation: boolean;
  hourly_rate: number;
  consultation_fee: number;
  fee_description: string;
  profile_url?: string;
}

interface ApiSolicitorListResponse {
  success: boolean;
  data: ApiSolicitorListItem[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

interface ApiCompareSolicitorItem {
  id: number;
  name: string;
  firm_name: string;
  job_title: string;
  avatar: string | null;
  location: string;
  city: string;
  postcode: string;
  sra_number: string;
  is_verified: boolean;
  google_rating: number;
  google_reviews_count: number;
  show_google_rating: boolean;
  offers_free_consultation: boolean;
  hourly_rate: number;
  consultation_fee: number;
  fee_description: string;
  experience_years: number;
  practice_areas: string[];
  bio: string;
}

interface ApiCompareResponse {
  success: boolean;
  count: number;
  data: ApiCompareSolicitorItem[];
}

interface ApiSolicitorDetailResponse {
  success: boolean;
  data: ApiSolicitorListItem & {
    bio?: string;
    experience_years?: number;
    office_address?: string;
    website?: string;
    public_email?: string;
    phone?: string;
    firm_sra_number?: string;
    overview?: {
      headline: string;
      bio: string;
      can_help_with: string[];
    };
    services_and_specialisms?: Array<{
      id: number;
      name: string;
      slug: string;
      description: string;
      specialisms: string[];
    }>;
    fees_and_pricing?: {
      offers_free_consultation: boolean;
      hourly_rate: number;
      consultation_fee: number;
      fee_description: string;
      disclaimer?: string;
      more_solicitors_link?: {
        text: string;
        url: string;
      };
      tiers: Array<{
        type: string;
        badge: string;
        practice_area: string;
        title: string;
        price_display: string;
        vat_note?: string;
        details?: string;
      }>;
    };
    location_details?: {
      office_address: string;
      service_area: string;
      phone: string;
      email: string;
      map_preview?: {
        title: string;
        latitude: number;
        longitude: number;
        map_url: string | null;
      };
    };
    client_reviews?: {
      show_google_rating: boolean;
      google_rating: number;
      google_reviews_count: number;
      source_label?: string;
      source_badge?: string;
      disclaimer?: string;
      see_all_url?: string;
      reviews: Array<{
        author_name: string;
        author_initial?: string;
        rating: number;
        relative_time: string;
        source?: string;
        text: string;
      }>;
    };
  };
}

const getInitials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const mapListItemToSolicitor = (item: ApiSolicitorListItem): Solicitor => {
  const idStr = String(item.id);
  const practiceNames = (item.practice_areas || []).map((pa) => pa.name);

  return {
    id: idStr,
    slug: idStr,
    name: item.name,
    title: item.job_title,
    firmName: item.firm_name,
    sraNumber: item.sra_number,
    isSraVerified: item.is_verified,
    avatarUrl: item.avatar || undefined,
    avatarInitials: getInitials(item.name),
    bio: item.bio_snippet || '',
    yearsExperience: 0,
    location: {
      addressLine1: item.location,
      city: item.city,
      postcode: item.postcode,
      latitude: item.latitude ?? undefined,
      longitude: item.longitude ?? undefined,
      distanceMiles: item.distance_miles ?? undefined,
    },
    practiceAreas: practiceNames,
    specialisms: practiceNames,
    languages: ['English'],
    rating: item.google_rating ?? 0,
    reviewCount: item.google_reviews_count ?? 0,
    showGoogleRating: item.show_google_rating,
    feeDescription: item.fee_description,
    profileUrl: item.profile_url || `/solicitors/${idStr}`,
    responseRatePercent: 98,
    averageResponseTime: 'Within 2 hours',
    phone: '',
    email: '',
    acceptingNewClients: true,
    videoConsultationAvailable: true,
    feeStructure: {
      consultationType: item.offers_free_consultation ? 'free' : 'paid',
      consultationFee: item.consultation_fee,
      hourlyRateFrom: item.hourly_rate,
      legalAidAvailable: false,
      noWinNoFeeAvailable: false,
      customFees: [],
    },
    reviews: [],
  };
};

const mapCompareItemToSolicitor = (item: ApiCompareSolicitorItem): Solicitor => {
  const idStr = String(item.id);
  return {
    id: idStr,
    slug: idStr,
    name: item.name,
    title: item.job_title,
    firmName: item.firm_name,
    sraNumber: item.sra_number,
    isSraVerified: item.is_verified,
    avatarUrl: item.avatar || undefined,
    avatarInitials: getInitials(item.name),
    bio: item.bio || '',
    yearsExperience: item.experience_years ?? 0,
    location: {
      addressLine1: item.location,
      city: item.city,
      postcode: item.postcode,
      latitude: 0,
      longitude: 0,
    },
    practiceAreas: item.practice_areas || [],
    specialisms: item.practice_areas || [],
    languages: ['English'],
    rating: item.google_rating ?? 0,
    reviewCount: item.google_reviews_count ?? 0,
    showGoogleRating: item.show_google_rating,
    feeDescription: item.fee_description,
    profileUrl: `/solicitors/${idStr}`,
    responseRatePercent: 98,
    averageResponseTime: 'Within 2 hours',
    phone: '',
    email: '',
    acceptingNewClients: true,
    videoConsultationAvailable: true,
    feeStructure: {
      consultationType: item.offers_free_consultation ? 'free' : 'paid',
      consultationFee: item.consultation_fee,
      hourlyRateFrom: item.hourly_rate,
      legalAidAvailable: false,
      noWinNoFeeAvailable: false,
      customFees: [],
    },
    reviews: [],
  };
};

const mapDetailToSolicitor = (item: ApiSolicitorDetailResponse['data']): Solicitor => {
  const base = mapListItemToSolicitor(item);
  const specialismsFromServices =
    item.services_and_specialisms?.flatMap((s) => s.specialisms) || [];

  return {
    ...base,
    bio: item.overview?.bio || item.bio || item.bio_snippet || '',
    yearsExperience: item.experience_years ?? 0,
    phone: item.location_details?.phone || item.phone || '',
    email: item.location_details?.email || item.public_email || '',
    websiteUrl: item.website,
    sraNumber: item.firm_sra_number || item.sra_number,
    specialisms:
      item.overview?.can_help_with?.length
        ? item.overview.can_help_with
        : specialismsFromServices.length
          ? specialismsFromServices
          : base.specialisms,
    location: {
      addressLine1: item.location_details?.office_address || item.office_address || item.location,
      city: item.city,
      postcode: item.postcode,
      latitude: item.location_details?.map_preview?.latitude ?? 0,
      longitude: item.location_details?.map_preview?.longitude ?? 0,
    },
    overview: item.overview
      ? {
          headline: item.overview.headline,
          bio: item.overview.bio,
          canHelpWith: item.overview.can_help_with || [],
        }
      : undefined,
    servicesAndSpecialisms: item.services_and_specialisms,
    feesAndPricing: item.fees_and_pricing
      ? {
          offersFreeConsultation: item.fees_and_pricing.offers_free_consultation,
          hourlyRate: item.fees_and_pricing.hourly_rate,
          consultationFee: item.fees_and_pricing.consultation_fee,
          feeDescription: item.fees_and_pricing.fee_description,
          disclaimer: item.fees_and_pricing.disclaimer,
          moreSolicitorsLink: item.fees_and_pricing.more_solicitors_link,
          tiers: (item.fees_and_pricing.tiers || []).map((tier) => ({
            type: tier.type,
            badge: tier.badge,
            practiceArea: tier.practice_area,
            title: tier.title,
            priceDisplay: tier.price_display,
            vatNote: tier.vat_note,
            details: tier.details,
          })),
        }
      : undefined,
    locationDetails: item.location_details
      ? {
          officeAddress: item.location_details.office_address,
          serviceArea: item.location_details.service_area,
          phone: item.location_details.phone,
          email: item.location_details.email,
          mapPreview: item.location_details.map_preview
            ? {
                title: item.location_details.map_preview.title,
                latitude: item.location_details.map_preview.latitude,
                longitude: item.location_details.map_preview.longitude,
                mapUrl: item.location_details.map_preview.map_url,
              }
            : undefined,
        }
      : undefined,
    clientReviews: item.client_reviews
      ? {
          showGoogleRating: item.client_reviews.show_google_rating,
          googleRating: item.client_reviews.google_rating,
          googleReviewsCount: item.client_reviews.google_reviews_count,
          sourceLabel: item.client_reviews.source_label,
          sourceBadge: item.client_reviews.source_badge,
          disclaimer: item.client_reviews.disclaimer,
          seeAllUrl: item.client_reviews.see_all_url,
          reviews: (item.client_reviews.reviews || []).map((rev, idx) => ({
            id: `rev-${idx}`,
            authorName: rev.author_name,
            authorInitial: rev.author_initial,
            rating: rev.rating,
            relativeTime: rev.relative_time,
            source: rev.source,
            text: rev.text,
          })),
        }
      : undefined,
  };
};

export const solicitorApi = {
  searchSolicitors: async (params?: SolicitorFilterParams): Promise<SolicitorSearchResult> => {
    const queryParams: Record<string, string | number> = {
      page: params?.page || 1,
      per_page: params?.perPage || 10,
    };

    if (params?.query) queryParams.q = params.query;
    if (params?.location) queryParams.location = params.location;
    if (params?.lat != null && params.lng != null) {
      queryParams.lat = params.lat;
      queryParams.lng = params.lng;
    }
    if (params?.distanceMiles != null) queryParams.radius = params.distanceMiles;
    if (params?.practiceArea) queryParams.practice_areas = params.practiceArea;
    if (params?.feeType) queryParams.fee_structure = params.feeType;
    if (params?.freeConsultationOnly) queryParams.free_consultation = 1;
    if (params?.priceRange) queryParams.price_range = params.priceRange;
    if (params?.minRating) queryParams.min_rating = params.minRating;
    if (params?.sortBy) queryParams.sort_by = params.sortBy;

    const response = await apiClient.get<ApiSolicitorListResponse>(
      ENDPOINTS.PUBLIC.SOLICITORS,
      {
        params: queryParams,
        withCredentials: false,
      }
    );

    if (!response.data?.success) {
      throw new Error('Failed to fetch solicitors');
    }

    const rows = response.data.data;
    const radius = params?.distanceMiles;
    const items = rows.filter(row => includeLocationResult(row.distance_miles, radius)).map(mapListItemToSolicitor);
    const meta = response.data.meta || {
      current_page: 1,
      last_page: 1,
      per_page: 10,
      total: items.length,
    };

    return {
      items,
      omittedCount: rows.length - items.length,
      total: meta.total,
      currentPage: meta.current_page,
      lastPage: meta.last_page,
      perPage: meta.per_page,
    };
  },

  compareSolicitors: async (ids: string[]): Promise<Solicitor[]> => {
    if (!ids.length) return [];
    const response = await apiClient.get<ApiCompareResponse>(
      ENDPOINTS.PUBLIC.SOLICITORS_COMPARE,
      {
        params: { ids: ids.slice(0, 4).join(',') },
        withCredentials: false,
      }
    );

    if (!response.data?.success) {
      throw new Error('Failed to fetch solicitor comparison');
    }

    return (response.data.data || []).map(mapCompareItemToSolicitor);
  },

  getSolicitorBySlug: async (idOrSlug: string): Promise<Solicitor> => {
    const response = await apiClient.get<ApiSolicitorDetailResponse>(
      ENDPOINTS.PUBLIC.SOLICITOR_BY_SLUG(idOrSlug),
      { withCredentials: false }
    );

    if (!response.data?.success || !response.data?.data) {
      throw new Error('Solicitor profile not found');
    }

    return mapDetailToSolicitor(response.data.data);
  },

  getFeaturedSolicitors: async (): Promise<Solicitor[]> => {
    try {
      const response = await apiClient.get<Solicitor[]>(ENDPOINTS.PUBLIC.FEATURED_SOLICITORS);
      return response.data;
    } catch {
      return MOCK_SOLICITORS.slice(0, 3);
    }
  },
};
