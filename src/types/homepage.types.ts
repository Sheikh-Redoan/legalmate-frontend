export interface HomepageHero {
  badge: string;
  headline: string;
  subtext: string;
  popular_tags: string[];
  search_btn_text: string;
  image_url: string;
}

export interface HomepagePracticeArea {
  id: number;
  name: string;
  slug: string;
  category: string;
  image: string | null;
  description: string;
}

export interface HomepagePracticeSection {
  badge: string;
  title: string;
  subtext: string;
  cta_text: string;
  practice_areas: HomepagePracticeArea[];
}

export interface HomepageSolicitorPracticeArea {
  id: number;
  name: string;
  slug: string;
}

export interface HomepageSolicitor {
  id: number;
  name: string;
  firm_name: string;
  job_title: string;
  avatar: string | null;
  city: string;
  location: string;
  google_rating: number;
  google_reviews_count: number;
  show_google_rating: boolean;
  offers_free_consultation: boolean;
  hourly_rate: number;
  consultation_fee: number;
  fee_description: string;
  is_verified: boolean;
  practice_areas: HomepageSolicitorPracticeArea[];
}

export interface HomepageSolicitorSection {
  badge: string;
  title: string;
  subtext: string;
  cta_text: string;
  solicitors: HomepageSolicitor[];
}

export interface HomepageSolicitorBanner {
  badge: string;
  headline: string;
  subtext: string;
  cta_text: string;
  cta_link: string;
  image_url: string;
}

export interface HomepageFaq {
  question: string;
  answer: string;
}

export interface HomepageTestimonial {
  role: string;
  text: string;
  rating: number;
  client_name: string;
}

export interface HomepageAnnouncement {
  badge: string;
  message: string;
  cta_link: string;
  cta_text: string;
  is_active: boolean;
}

export interface HomepageFooter {
  address: string;
  disclaimer: string;
  support_email: string;
  support_phone: string;
  copyright_text: string;
}

export interface HomepageData {
  hero: HomepageHero;
  practice_section: HomepagePracticeSection;
  practice_area_list: HomepagePracticeArea[];
  solicitor_section: HomepageSolicitorSection;
  solicitor_list: HomepageSolicitor[];
  solicitor_banner: HomepageSolicitorBanner;
  faqs: HomepageFaq[];
  testimonials: HomepageTestimonial[];
  announcement: HomepageAnnouncement;
  footer: HomepageFooter;
}

export interface HomepageApiResponse {
  success: boolean;
  data: HomepageData;
}
