export const ENDPOINTS = {
  // Auth
  AUTH: {
    CLIENT_REGISTER: '/api/register',
    CLIENT_LOGIN: '/api/login',
    CLIENT_VERIFY_EMAIL: '/api/verify-email',
    CLIENT_RESEND_OTP: '/api/resend-otp',
    LOGOUT: '/api/logout',
    ME: '/api/user',
  },

  // Public / Search
  PUBLIC: {
    HOMEPAGE: '/api/homepage/data',
    LOCATION_OPTIONS: '/api/locations/autocomplete',
    PAGE: (slug: string) => `/api/pages/${slug}`,
    SOLICITORS: '/api/solicitors',
    SOLICITORS_COMPARE: '/api/solicitors/compare',
    SOLICITOR_BY_SLUG: (slug: string | number) => `/api/solicitors/${slug}`,
    PRACTICE_AREAS: '/api/practice-areas',
    GROUPWISE_PRACTICE_AREAS: '/api/groupwise/practice-areas',
    FEATURED_SOLICITORS: '/solicitors/featured',
    FOR_SOLICITORS: '/api/for-solicitors',
  },

  // Enquiries
  ENQUIRIES: {
    SUBMIT: '/enquiries',
    GET_BY_ID: (id: string) => `/enquiries/${id}`,
  },

  // Client Portal
  CLIENT_PORTAL: {
    ACCOUNT: '/client/account',
    UPDATE_PROFILE: '/client/profile',
    SAVED_SOLICITORS: '/client/saved-solicitors',
    TOGGLE_SAVED_SOLICITOR: (id: string) => `/client/saved-solicitors/${id}`,
    ENQUIRIES: '/client/enquiries',
    APPOINTMENTS: '/client/appointments',
  },

  SOLICITOR_PORTAL: '/api/solicitor',

  SOLICITOR_ENQUIRIES: {
    LIST: '/api/solicitor/enquiries',
    DETAIL: (id: string | number) => `/api/solicitor/enquiries/${encodeURIComponent(String(id))}`,
    STATUS: (id: string | number) => `/api/solicitor/enquiries/${encodeURIComponent(String(id))}/status`,
    NOTE: (id: string | number) => `/api/solicitor/enquiries/${encodeURIComponent(String(id))}/note`,
    OUTCOME: (id: string | number) => `/api/solicitor/enquiries/${encodeURIComponent(String(id))}/outcome`,
  },
};
