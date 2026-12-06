import { apiClient } from '../../../api/axiosClient';
import { ENDPOINTS } from '../../../api/endpoints';
import { HomepageApiResponse, HomepageData } from '../../../types/homepage.types';
import {
  ApiGroupwisePracticeAreasResponse,
  ApiPracticeAreaItem,
  ApiPracticeAreasResponse,
  ApiPracticeCategoryGroup,
  PracticeArea,
} from '../../../types/practiceArea.types';
import { ForSolicitorsApiResponse, ForSolicitorsData } from '../../../types/forSolicitors.types';

export const MOCK_PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'pa-1',
    slug: 'family-law-divorce',
    name: 'Family Law & Divorce',
    description: 'Divorce proceedings, child arrangement orders, financial settlements, and prenuptial agreements.',
    iconName: 'HeartHandshake',
    subcategories: ['Divorce & Separation', 'Child Custody & Contact', 'Financial Settlements', 'Cohabitation Agreements', 'Domestic Abuse Injunctions'],
    popularSearches: ['Fixed fee uncontested divorce', 'Child arrangement order solicitor', 'Clean break financial order'],
    averageHourlyRate: 220,
  },
  {
    id: 'pa-2',
    slug: 'conveyancing-property',
    name: 'Conveyancing & Property',
    description: 'Residential sales, freehold & leasehold purchases, remortgaging, lease extensions, and transfers of equity.',
    iconName: 'Home',
    subcategories: ['Freehold House Purchase', 'Leasehold Flat Purchase', 'Property Sale', 'Remortgage Conveyancing', 'Transfer of Equity'],
    popularSearches: ['Fixed fee conveyancing quote', 'First time buyer solicitor London', 'Lease extension specialist'],
    averageHourlyRate: 195,
  },
  {
    id: 'pa-3',
    slug: 'wills-probate-trusts',
    name: 'Wills, Probate & Trusts',
    description: 'Will writing, Lasting Powers of Attorney (LPA), estate administration, grant of probate, and inheritance tax planning.',
    iconName: 'Scroll',
    subcategories: ['Standard Single Will', 'Mirror Wills for Couples', 'Lasting Power of Attorney (LPA)', 'Grant of Probate Application', 'Estate Administration'],
    popularSearches: ['Fixed fee mirror wills', 'LPA solicitor near me', 'Probate solicitor fees UK'],
    averageHourlyRate: 210,
  },
  {
    id: 'pa-4',
    slug: 'employment-law',
    name: 'Employment Law',
    description: 'Settlement agreements, unfair dismissal, workplace discrimination, disciplinary hearings, and redundancy advice.',
    iconName: 'Briefcase',
    subcategories: ['Settlement Agreement Review', 'Unfair Dismissal Claims', 'Workplace Discrimination', 'Redundancy Rights', 'Employment Tribunal Representation'],
    popularSearches: ['Employer paid settlement agreement', 'Constructive dismissal solicitor', 'Employment tribunal lawyer'],
    averageHourlyRate: 240,
  },
  {
    id: 'pa-5',
    slug: 'personal-injury',
    name: 'Personal Injury',
    description: 'Road traffic accidents, workplace accidents, public liability, medical negligence, and No Win No Fee claims.',
    iconName: 'Activity',
    subcategories: ['Road Traffic Accidents (RTA)', 'Accidents at Work', 'Slips, Trips & Falls', 'Clinical & Medical Negligence', 'Serious Injury Claims'],
    popularSearches: ['No Win No Fee solicitor', 'Medical negligence claims UK', 'Whiplash solicitor compensation'],
    averageHourlyRate: 230,
  },
  {
    id: 'pa-6',
    slug: 'criminal-defence',
    name: 'Criminal Defence',
    description: 'Police station representation, magistrates court defence, crown court trials, and motoring offences.',
    iconName: 'Scale',
    subcategories: ['Police Station 24/7 Advice', 'Magistrates Court Defence', 'Motoring & Driving Offences', 'Crown Court Trials', 'Fraud & Financial Crime'],
    popularSearches: ['Drink driving solicitor', '24/7 police station legal aid', 'Speeding offence lawyer'],
    averageHourlyRate: 250,
  },
  {
    id: 'pa-7',
    slug: 'immigration-law',
    name: 'Immigration Law',
    description: 'Spouse & partner visas, skilled worker visas, British citizenship, indefinite leave to remain (ILR), and appeals.',
    iconName: 'Globe',
    subcategories: ['Spouse & Family Visas', 'Skilled Worker Visa (Tier 2)', 'Indefinite Leave to Remain (ILR)', 'British Citizenship Applications', 'Immigration Appeals & Judicial Review'],
    popularSearches: ['UK spouse visa solicitor', 'Indefinite leave to remain fixed fee', 'Sponsor licence application lawyer'],
    averageHourlyRate: 225,
  },
  {
    id: 'pa-8',
    slug: 'commercial-corporate',
    name: 'Commercial & Corporate',
    description: 'Business formation, contracts, terms of business, shareholder agreements, mergers & acquisitions, and GDPR compliance.',
    iconName: 'Building2',
    subcategories: ['Shareholders Agreements', 'Commercial Contracts & Terms', 'Company Formation & Governance', 'Commercial Lease Agreements', 'Asset & Share Sales'],
    popularSearches: ['Shareholder agreement solicitor', 'Commercial lease review fixed fee', 'Startup legal packages UK'],
    averageHourlyRate: 280,
  },
  {
    id: 'pa-9',
    slug: 'litigation-dispute-resolution',
    name: 'Litigation & Dispute Resolution',
    description: 'Breach of contract, debt recovery, property boundary disputes, contested probate, and professional negligence.',
    iconName: 'Gavel',
    subcategories: ['Debt Recovery & Enforcement', 'Breach of Contract Disputes', 'Boundary & Property Disputes', 'Contested Wills & Probate', 'Civil Mediation'],
    popularSearches: ['Civil litigation solicitor', 'Boundary dispute lawyer', 'Small claims court assistance'],
    averageHourlyRate: 260,
  },
  {
    id: 'pa-10',
    slug: 'landlord-tenant',
    name: 'Landlord & Tenant',
    description: 'Section 21 and Section 8 evictions, tenancy deposit disputes, rent arrears recovery, and tenancy agreements.',
    iconName: 'Key',
    subcategories: ['Section 8 & 21 Eviction Notices', 'Possession Proceedings', 'Tenancy Agreement Drafting', 'Deposit Protection Disputes', 'Disrepair Claims'],
    popularSearches: ['Section 21 eviction solicitor fixed fee', 'Tenant eviction lawyer London', 'Landlord legal advice'],
    averageHourlyRate: 215,
  },
];

export const publicApi = {
  getHomepageData: async (): Promise<HomepageData> => {
    const response = await apiClient.get<HomepageApiResponse>(ENDPOINTS.PUBLIC.HOMEPAGE, {
      withCredentials: false,
    });
    if (!response.data?.success || !response.data?.data) {
      throw new Error('Failed to load homepage data');
    }
    return response.data.data;
  },

  getAllPracticeAreas: async (): Promise<ApiPracticeAreaItem[]> => {
    const response = await apiClient.get<ApiPracticeAreasResponse>(
      ENDPOINTS.PUBLIC.PRACTICE_AREAS,
      { withCredentials: false }
    );
    if (!response.data?.success || !Array.isArray(response.data?.data)) {
      throw new Error('Failed to load practice areas');
    }
    return response.data.data;
  },

  getGroupwisePracticeAreas: async (): Promise<ApiPracticeCategoryGroup[]> => {
    const response = await apiClient.get<ApiGroupwisePracticeAreasResponse>(
      ENDPOINTS.PUBLIC.GROUPWISE_PRACTICE_AREAS,
      { withCredentials: false }
    );
    if (!response.data?.success || !Array.isArray(response.data?.data)) {
      throw new Error('Failed to load grouped practice areas');
    }
    return response.data.data;
  },

  getPracticeAreas: async (): Promise<PracticeArea[]> => {
    try {
      const response = await apiClient.get<PracticeArea[]>(ENDPOINTS.PUBLIC.PRACTICE_AREAS);
      return response.data;
    } catch {
      // Fallback mock
      return MOCK_PRACTICE_AREAS;
    }
  },

  getForSolicitorsData: async (): Promise<ForSolicitorsData> => {
    const response = await apiClient.get<ForSolicitorsApiResponse>(
      ENDPOINTS.PUBLIC.FOR_SOLICITORS,
      { withCredentials: false }
    );
    if (!response.data?.success || !response.data?.data) {
      throw new Error('Failed to load for-solicitors data');
    }
    return response.data.data;
  },
};
