export const ENDPOINTS = {
  // Auth
  AUTH: {
    CLIENT_REGISTER: '/api/register',
    CLIENT_LOGIN: '/api/login',
    CLIENT_VERIFY_EMAIL: '/api/verify-email',
    CLIENT_RESEND_OTP: '/api/resend-otp',
    SOLICITOR_REGISTER: '/auth/solicitor/register',
    SOLICITOR_VERIFY_EMAIL: '/auth/solicitor/verify-email',
    SOLICITOR_RESEND_OTP: '/auth/solicitor/resend-otp',
    SOLICITOR_LOGIN: '/auth/solicitor/login',
    SOLICITOR_FORGOT_PASSWORD: '/auth/solicitor/forgot-password',
    SOLICITOR_RESET_PASSWORD: '/auth/solicitor/reset-password',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },

  // Public / Search
  PUBLIC: {
    HOMEPAGE: '/api/homepage/data',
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

  // Lawyer Portal
  LAWYER_PORTAL: {
    OVERVIEW: '/lawyer/dashboard/overview',
    ONBOARDING: '/lawyer/onboarding',
    PROFILE: '/lawyer/profile',
    SERVICES: '/lawyer/services',
    FEES: '/lawyer/fees',
    LOCATION: '/lawyer/location',
    REVIEWS: '/lawyer/reviews',
    REVIEWS_SYNC: '/lawyer/reviews/sync-google',
    ENQUIRIES: '/lawyer/enquiries',
    ENQUIRY_UPDATE_STATUS: (id: string) => `/lawyer/enquiries/${id}/status`,
    ENQUIRY_PRIVATE_NOTES: (id: string) => `/lawyer/enquiries/${id}/notes`,
    APPOINTMENTS: '/lawyer/appointments',
    APPOINTMENT_ACTION: (id: string) => `/lawyer/appointments/${id}/action`,
    NOTIFICATIONS: '/lawyer/notifications',
    SETTINGS: '/lawyer/settings',
  },
};
