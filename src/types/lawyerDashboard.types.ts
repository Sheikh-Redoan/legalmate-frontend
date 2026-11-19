import { Enquiry } from './enquiry.types';
import { Appointment } from './clientPortal.types';
import { GoogleReview } from './solicitor.types';

export interface DashboardMetric {
  label: string;
  value: string | number;
  changePercent?: number;
  trend?: 'up' | 'down' | 'neutral';
  subtext?: string;
}

export interface MissingInfoItem {
  id: string;
  label: string;
  actionUrl: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
}

export interface LawyerDashboardOverview {
  listingStatus: 'active' | 'under_review' | 'paused' | 'incomplete';
  profileCompletionPercent: number;
  missingItems: MissingInfoItem[];
  metrics: {
    viewsThisMonth: number;
    enquiriesThisMonth: number;
    responseRatePercent: number;
    avgRating: number;
    totalReviews: number;
  };
  recentEnquiries: Enquiry[];
  upcomingAppointments: Appointment[];
  reviews: GoogleReview[];
}
