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
