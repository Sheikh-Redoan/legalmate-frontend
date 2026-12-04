export interface PracticeArea {
  id: string;
  slug: string;
  name: string;
  description: string;
  iconName: string;
  subcategories: string[];
  popularSearches?: string[];
  averageHourlyRate?: number;
}

export interface ApiPracticeCategoryRef {
  id: number;
  name: string;
  slug: string;
}

export interface ApiPracticeAreaItem {
  id: number;
  name: string;
  title: string;
  slug: string;
  description: string;
  image: string | null;
  icon: string | null;
  status: string;
  solicitors_count: number;
  practice_category: ApiPracticeCategoryRef;
}

export interface ApiPracticeAreasResponse {
  success: boolean;
  message: string;
  data: ApiPracticeAreaItem[];
}

export interface ApiGroupPracticeArea {
  id: number;
  practice_category_id: number;
  name: string;
  image: string | null;
  slug: string;
  category_group: string;
  solicitors_count: number;
  status: string;
  description: string;
  image_url: string | null;
}

export interface ApiPracticeCategoryGroup {
  id: number;
  name: string;
  slug: string;
  description: string;
  status: string;
  practice_areas: ApiGroupPracticeArea[];
}

export interface ApiGroupwisePracticeAreasResponse {
  success: boolean;
  message: string;
  data: ApiPracticeCategoryGroup[];
}
