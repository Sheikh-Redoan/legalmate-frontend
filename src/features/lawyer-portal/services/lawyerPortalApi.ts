import type { Solicitor } from "@/types/solicitor.types";
import type { Appointment } from "@/types/clientPortal.types";
import { apiClient } from "@/api/axiosClient";

// ---- Types ----

export interface LawyerOverviewMetrics {
  totalEnquiries: number;
  newEnquiries: number;
  profileViews: number;
  profileViewsTrend: number; // % change
  conversionRate: number;
  responseRate: number;
  avgResponseTime: string;
  listingStatus: "live" | "pending_review" | "suspended" | "draft";
  profileCompletion: number; // 0-100
  missingFields: string[];
}

export interface LawyerEnquiry {
  id: string;
  clientName: string;
  clientInitials: string;
  practiceArea: string;
  summary: string;
  preferredContact: "phone" | "email" | "video";
  urgency: "urgent" | "routine" | "flexible";
  status: "new" | "viewed" | "accepted" | "declined" | "responded" | "closed";
  outcome?: "converted" | "not_converted" | "pending";
  privateNotes?: string;
  createdAt: string;
  respondedAt?: string;
}

export interface LawyerAppointment extends Appointment {
  time: string;
  duration: string;
  method: "video" | "in_person" | "phone";
  rescheduleRequested?: boolean;
}

export interface LawyerNotification {
  id: string;
  type:
    | "new_enquiry"
    | "appointment_booked"
    | "review_posted"
    | "profile_approved";
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

// ---- Mock Data ----

export const MOCK_OVERVIEW: LawyerOverviewMetrics = {
  totalEnquiries: 42,
  newEnquiries: 7,
  profileViews: 1_234,
  profileViewsTrend: 12.5,
  conversionRate: 68,
  responseRate: 95,
  avgResponseTime: "2.4 hrs",
  listingStatus: "live",
  profileCompletion: 78,
  missingFields: [
    "Profile photo",
    "Free consultation toggle",
    "Accreditations",
  ],
};

export const MOCK_ENQUIRIES: LawyerEnquiry[] = [
  {
    id: "enq-001",
    clientName: "James Okafor",
    clientInitials: "JO",
    practiceArea: "Family Law & Divorce",
    summary:
      "Seeking advice on uncontested divorce with clean break order. Property involved.",
    preferredContact: "phone",
    urgency: "routine",
    status: "new",
    createdAt: "2026-11-18T09:12:00Z",
  },
  {
    id: "enq-002",
    clientName: "Sarah Blackwood",
    clientInitials: "SB",
    practiceArea: "Conveyancing",
    summary:
      "Leasehold flat purchase in Manchester city centre. Mortgage approved.",
    preferredContact: "email",
    urgency: "routine",
    status: "accepted",
    outcome: "converted",
    createdAt: "2026-11-14T11:00:00Z",
    respondedAt: "2026-11-14T13:45:00Z",
  },
  {
    id: "enq-003",
    clientName: "Mohammed Rashid",
    clientInitials: "MR",
    practiceArea: "Employment Law",
    summary:
      "Unfair dismissal claim following redundancy. 2-year employment, no prior warnings.",
    preferredContact: "video",
    urgency: "urgent",
    status: "responded",
    outcome: "pending",
    privateNotes: "Strong case. Advised to gather payslips and contract.",
    createdAt: "2026-11-10T08:30:00Z",
    respondedAt: "2026-11-10T10:00:00Z",
  },
];

export const MOCK_APPOINTMENTS: LawyerAppointment[] = [
  {
    id: "apt-001",
    solicitorId: "sol-001",
    solicitorName: "Harriet Clarke",
    firmName: "Clarke Legal LLP",
    clientName: "James Okafor",
    clientEmail: "james.o@example.com",
    clientPhone: "07900 123456",
    date: "2026-11-25",
    timeSlot: "10:00 - 10:30",
    time: "10:00",
    duration: "30 min",
    type: "video",
    method: "video",
    meetingLink: "https://meet.legalmate.co.uk/room/harriet-james-001",
    status: "confirmed",
    practiceArea: "Family Law",
  } as LawyerAppointment,
  {
    id: "apt-002",
    solicitorId: "sol-001",
    solicitorName: "Harriet Clarke",
    firmName: "Clarke Legal LLP",
    clientName: "Sarah Blackwood",
    clientEmail: "sarah.b@example.com",
    clientPhone: "07800 654321",
    date: "2026-11-27",
    timeSlot: "14:00 - 14:30",
    time: "14:00",
    duration: "30 min",
    type: "phone",
    method: "phone",
    status: "pending",
    practiceArea: "Conveyancing",
    rescheduleRequested: true,
  } as LawyerAppointment,
];

export const MOCK_NOTIFICATIONS: LawyerNotification[] = [
  {
    id: "notif-1",
    type: "new_enquiry",
    title: "New enquiry received",
    body: "James Okafor submitted an enquiry about Family Law & Divorce.",
    read: false,
    createdAt: "2026-11-18T09:12:00Z",
  },
  {
    id: "notif-2",
    type: "appointment_booked",
    title: "Appointment confirmed",
    body: "Video call with James Okafor on 25 Nov at 10:00.",
    read: true,
    createdAt: "2026-11-16T14:30:00Z",
  },
];

// ---- API ----

export const lawyerPortalApi = {
  getOverview: async (): Promise<LawyerOverviewMetrics> => {
    try {
      const r = await apiClient.get("/api/lawyer/overview");
      return r.data;
    } catch {
      return MOCK_OVERVIEW;
    }
  },
  updateProfile: async (data: FormData): Promise<Solicitor> => {
    const r = await apiClient.post("/api/solicitor/profile", data);
    return r.data;
  },
  getSolitorServices: async (): Promise<Solicitor> => {
    const r = await apiClient.get("/api/solicitor/services");
    return r.data;
  },

  getEnquiries: async (): Promise<LawyerEnquiry[]> => {
    try {
      const r = await apiClient.get("/api/lawyer/enquiries");
      return r.data;
    } catch {
      return MOCK_ENQUIRIES;
    }
  },

  getEnquiryById: async (id: string): Promise<LawyerEnquiry | undefined> => {
    try {
      const r = await apiClient.get(`/api/lawyer/enquiries/${id}`);
      return r.data;
    } catch {
      return MOCK_ENQUIRIES.find((e) => e.id === id);
    }
  },

  updateEnquiry: async (
    id: string,
    data: Partial<LawyerEnquiry>,
  ): Promise<LawyerEnquiry> => {
    try {
      const r = await apiClient.patch(`/api/lawyer/enquiries/${id}`, data);
      return r.data;
    } catch {
      const e = MOCK_ENQUIRIES.find((e) => e.id === id)!;
      return { ...e, ...data };
    }
  },

  getAppointments: async (): Promise<LawyerAppointment[]> => {
    try {
      const r = await apiClient.get("/api/lawyer/appointments");
      return r.data;
    } catch {
      return MOCK_APPOINTMENTS;
    }
  },

  getNotifications: async (): Promise<LawyerNotification[]> => {
    try {
      const r = await apiClient.get("/api/lawyer/notifications");
      return r.data;
    } catch {
      return MOCK_NOTIFICATIONS;
    }
  },
};
