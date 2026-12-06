import { SolicitorFilterParams } from '../types/solicitor.types';

export const QUERY_KEYS = {
  auth: {
    me: () => ['auth', 'me'] as const,
  },
  homepage: () => ['homepage'] as const,
  solicitors: {
    all: () => ['solicitors'] as const,
    list: (params?: SolicitorFilterParams) => ['solicitors', 'list', params] as const,
    detail: (slug: string) => ['solicitors', 'detail', slug] as const,
    compare: (ids: string[]) => ['solicitors', 'compare', ids] as const,
    featured: () => ['solicitors', 'featured'] as const,
  },
  practiceAreas: {
    all: () => ['practice-areas'] as const,
    groupwise: () => ['practice-areas', 'groupwise'] as const,
  },
  forSolicitors: () => ['for-solicitors'] as const,
  clientAccount: () => ['client-portal', 'account'] as const,
  clientPortal: {
    account: () => ['client-portal', 'account'] as const,
    savedSolicitors: () => ['client-portal', 'saved-solicitors'] as const,
    enquiries: () => ['client-portal', 'enquiries'] as const,
    appointments: () => ['client-portal', 'appointments'] as const,
  },
  lawyerPortal: {
    overview: () => ['lawyer-portal', 'overview'] as const,
    profile: () => ['lawyer-portal', 'profile'] as const,
    services: () => ['lawyer-portal', 'services'] as const,
    fees: () => ['lawyer-portal', 'fees'] as const,
    location: () => ['lawyer-portal', 'location'] as const,
    reviews: () => ['lawyer-portal', 'reviews'] as const,
    enquiries: () => ['lawyer-portal', 'enquiries'] as const,
    enquiryDetail: (id: string) => ['lawyer-portal', 'enquiry', id] as const,
    appointments: () => ['lawyer-portal', 'appointments'] as const,
    notifications: () => ['lawyer-portal', 'notifications'] as const,
  },
};

// Legacy compat
export const queryKeys = QUERY_KEYS;
