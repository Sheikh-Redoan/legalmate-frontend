export interface ForSolicitorsStepItem {
  icon: string;
  step: string;
  title: string;
  description: string;
}

export interface ForSolicitorsBenefitItem {
  icon: string;
  title: string;
  description: string;
}

export interface ForSolicitorsStructuredData {
  hero_badge: string;
  hero_image: string | null;
  hero_headline: string;
  hero_subtext: string;
  hero_cta_primary_text: string;
  hero_cta_primary_link: string;
  hero_cta_secondary_text: string;
  hero_cta_secondary_link: string;
  benefits_badge: string;
  benefits_title: string;
  benefits_items: ForSolicitorsBenefitItem[];
  steps_badge: string;
  steps_title: string;
  steps_items: ForSolicitorsStepItem[];
  steps_cta_text: string;
  steps_cta_link: string;
  steps_banner_image: string | null;
  preview_card_title: string;
  preview_card_subtitle: string;
  preview_fixed_fee: string;
  preview_consultation_fee: string;
}

export interface ForSolicitorsData {
  slug: string;
  title: string;
  content: string | null;
  structured_data: ForSolicitorsStructuredData;
  meta_title: string;
  meta_description: string;
  updated_at: string;
}

export interface ForSolicitorsApiResponse {
  success: boolean;
  data: ForSolicitorsData;
}
