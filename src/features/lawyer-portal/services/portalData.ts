export type Fields = Record<string, unknown>;

export function object(value: unknown): Fields {
  if (value === null || typeof value !== 'object' || Array.isArray(value))
    throw new Error('Unexpected portal data format.');
  return Object.fromEntries(Object.entries(value));
}
export function nested(value: unknown): Fields {
  return value != null && typeof value === 'object' && !Array.isArray(value) ? object(value) : {};
}
export function text(...values: unknown[]): string {
  const value = values.find((v) => typeof v === 'number' || (typeof v === 'string' && v.trim()));
  return value == null ? '' : String(value);
}
export function list(data: unknown, key: string) {
  const root = nested(data);
  const collection = root[key] ?? data;
  const page = nested(collection);
  const items = Array.isArray(collection) ? collection : (page.data ?? page.items);
  if (!Array.isArray(items)) throw new Error(`Unexpected ${key} list format.`);
  return {
    items: items.map(object),
    pages: Number(
      page.last_page ?? nested(root.pagination).last_page ?? nested(root.meta).last_page ?? 1
    ),
  };
}
export function enquiryRow(value: unknown) {
  const data = object(value);
  const e = object(data.enquiry ?? data);
  const client = nested(e.client);
  const id = text(e.id);
  if (!id) throw new Error('An enquiry is missing its reference.');
  return {
    id,
    name: text(e.client_name, e.full_name, e.name, client.name),
    email: text(e.client_email, e.email, client.email),
    phone: text(e.client_phone, e.phone, client.phone),
    message: text(e.message, e.message_excerpt, e.summary),
    subject: text(e.subject),
    area: text(nested(e.practice_area).name, e.practice_area_name, e.practice_area),
    status: text(e.status, e.status_badge),
    contact: text(e.preferred_contact_method, e.contact_method, e.preferred_contact),
    date: text(e.received_at, e.created_at, e.submitted_at),
    note: text(e.private_note, e.private_notes, e.note),
    outcome: text(e.outcome),
  };
}

export interface DashboardChecklistItem {
  key: string;
  label: string;
  done: boolean;
  to: string;
}

const CHECKLIST_ITEMS: Record<string, { label: string; to: string }> = {
  professional_introduction: { label: 'Professional introduction', to: '../profile' },
  profile_photo: { label: 'Profile photo', to: '../profile' },
  practice_areas: { label: 'Practice areas', to: '../services' },
  fee_information: { label: 'Fee information', to: '../fees' },
  office_postcode: { label: 'Office postcode', to: '../location' },
  website: { label: 'Website', to: '../location' },
  regulatory_identifier: { label: 'Regulatory identifier', to: '../profile' },
};

const LEGACY_FIELD_LINKS: Record<string, string> = {
  'profile photo': '../profile',
  'free consultation toggle': '../fees',
  accreditations: '../profile',
  'office location': '../location',
  'practice areas': '../services',
};

function formatChecklistKey(key: string): string {
  const spaced = key.replaceAll('_', ' ').trim();
  return spaced ? spaced[0].toUpperCase() + spaced.slice(1) : '';
}

function numberOrNull(...values: unknown[]): number | null {
  for (const value of values) {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value === 'string') {
      const cleaned = value.trim().replace(/%$/, '');
      if (cleaned && Number.isFinite(Number(cleaned))) return Number(cleaned);
    }
  }
  return null;
}

function parseChecklist(d: Fields, completion: Fields): DashboardChecklistItem[] {
  if (d.checklist && typeof d.checklist === 'object' && !Array.isArray(d.checklist)) {
    return Object.entries(d.checklist).map(([key, value]) => {
      const meta = CHECKLIST_ITEMS[key];
      return {
        key,
        label: meta?.label ?? formatChecklistKey(key),
        done: value === true,
        to: meta?.to ?? '../profile',
      };
    });
  }

  const missing = d.missing_information ?? d.missing_fields ?? completion.missing_fields;
  if (!Array.isArray(missing)) return [];

  return missing
    .map((item) => {
      const entry = nested(item);
      const label = text(entry.label, entry.title, item);
      const done = entry.completed === true || entry.is_complete === true;
      return {
        key: label.toLowerCase().replace(/\s+/g, '_'),
        label,
        done,
        to: LEGACY_FIELD_LINKS[label.toLowerCase()] ?? '../profile',
      };
    })
    .filter((item) => item.label);
}

export function dashboardSummary(data: unknown) {
  const root = object(data);
  const d = object(root.dashboard ?? root);
  const banner = nested(d.listing_banner ?? d.banner);
  const completion = nested(d.profile_completion);
  const listing = nested(d.public_listing_preview ?? d.listing_preview);
  const stats = nested(d.listing_activity ?? d.activity);
  const lastUpdate = nested(d.last_updated);

  const name = text(d.name, d.full_name, listing.full_name, listing.name, listing.solicitor_name);
  const firstName = text(d.first_name) || (name ? name.split(/\s+/)[0] : '');
  const rawPercent = numberOrNull(
    completion.percentage,
    completion.percent,
    d.profile_completion_percentage,
    d.profile_completion
  );
  const percent = rawPercent === null ? null : Math.min(100, Math.max(0, Math.round(rawPercent)));

  const listingId = text(listing.id);
  const city = text(listing.city);
  const postcode = text(listing.postcode);
  const location = text(listing.location);

  return {
    firstName,
    name,
    avatar: text(d.avatar, d.avatar_url),
    title: text(d.welcome_message, nested(d.welcome).title, d.welcome),
    status: text(nested(d.listing_status).label, d.listing_status, d.application_status),
    visibility: text(d.listing_visibility),
    isLive: d.is_live === true || d.is_published === true || banner.is_live === true,
    banner: text(banner.title),
    message: text(banner.message, banner.description),
    percent,
    updated: text(lastUpdate.date, lastUpdate.timestamp, d.last_updated, d.updated_at),
    checklist: parseChecklist(d, completion),
    preview: {
      id: listingId,
      name: text(listing.full_name, listing.name, listing.solicitor_name, name),
      firm: text(listing.firm_name),
      location: location || [city, postcode].filter(Boolean).join(', '),
      city,
      postcode,
      avatar: text(listing.avatar, listing.avatar_url, d.avatar, d.avatar_url),
      practiceArea: text(nested(listing.practice_area).name, listing.practice_area),
      bio: text(listing.bio, listing.introduction),
      feeHighlight: text(listing.fee_highlight),
      profileUrl: text(listing.profile_url) || (listingId ? `/solicitors/${listingId}` : ''),
    },
    activity: {
      views: numberOrNull(stats.profile_views),
      enquiries: numberOrNull(stats.enquiries, stats.total_enquiries),
      compareAdds: numberOrNull(stats.compare_adds),
    },
  };
}

export interface ReviewItem {
  id: string;
  name: string;
  body: string;
  rating: number | null;
  date: string;
}

export interface ReviewSummary {
  placeId: string;
  rating: number | null;
  count: number | null;
  lastRefreshed: string;
  status: string;
  showRating: boolean;
  items: ReviewItem[];
}

export function reviewsSummary(value: unknown): ReviewSummary {
  const root = object(value);
  const d = object(root.google_business_profile ?? root.summary ?? root);
  return {
    placeId: text(d.google_place_id, d.place_id),
    rating: numberOrNull(d.google_rating, d.average_rating, d.rating),
    count: numberOrNull(d.google_reviews_count, d.review_count, d.total_reviews),
    lastRefreshed: text(
      d.last_refreshed,
      d.google_last_synced_at,
      d.last_synced_at,
      d.last_refreshed_at
    ),
    status: text(d.google_sync_status, d.sync_status),
    showRating: typeof d.show_google_rating === 'boolean' ? d.show_google_rating : true,
    items: Array.isArray(root.reviews)
      ? root.reviews.map((x, index) => {
          const r = nested(x);
          return {
            id: text(r.id) || String(index),
            name: text(r.author_name, r.author) || 'Google Reviewer',
            body: text(r.text, r.comment),
            rating: numberOrNull(r.rating),
            date: text(r.relative_time_description, r.created_at, r.time),
          };
        })
      : [],
  };
}

export function mergeReviewsRefresh(current: ReviewSummary, refreshed: unknown): ReviewSummary {
  const u = nested(refreshed);
  const nextRating = numberOrNull(u.google_rating, u.average_rating, u.rating);
  const nextCount = numberOrNull(u.google_reviews_count, u.review_count, u.total_reviews);
  const nextRefreshed = text(
    u.last_refreshed,
    u.google_last_synced_at,
    u.last_synced_at,
    u.last_refreshed_at
  );
  const nextStatus = text(u.google_sync_status, u.sync_status);
  const nextPlaceId = text(u.google_place_id, u.place_id);

  return {
    ...current,
    placeId: nextPlaceId || current.placeId,
    rating: nextRating !== null ? nextRating : current.rating,
    count: nextCount !== null ? nextCount : current.count,
    lastRefreshed: nextRefreshed || current.lastRefreshed,
    status: nextStatus || current.status,
    showRating: typeof u.show_google_rating === 'boolean' ? u.show_google_rating : current.showRating,
  };
}

export interface ActiveSession {
  device: string;
  lastActive: string;
}

export interface AccountSettingsSummary {
  name: string;
  email: string;
  verified: boolean;
  activeSessions: ActiveSession[];
}

export function accountSettingsSummary(value: unknown): AccountSettingsSummary {
  const root = object(value);
  const d = object(root.account_details ?? root.account ?? root.user ?? root);
  const rawSessions = d.active_sessions ?? root.active_sessions ?? d.sessions ?? root.sessions;

  return {
    name: text(d.contact_name, d.name, d.full_name),
    email: text(d.login_email, d.email),
    verified: d.is_email_verified === true || d.email_verified === true || !!d.email_verified_at,
    activeSessions: Array.isArray(rawSessions)
      ? rawSessions
          .map((item) => {
            const s = nested(item);
            return {
              device: text(s.device, s.user_agent, s.browser, s.name),
              lastActive: text(s.last_active, s.last_activity, s.updated_at),
            };
          })
          .filter((s) => s.device || s.lastActive)
      : [],
  };
}

export interface NotificationItem {
  id: string | number | null;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  timeAgo: string;
  createdAt: string;
  enquiryId: string;
  clientName: string;
  extra: Array<{ key: string; value: string }>;
}

export interface NotificationsSummary {
  counts: { all: number; unread: number };
  items: NotificationItem[];
}

const KNOWN_NOTIFICATION_DATA_KEYS = new Set([
  'enquiry_id',
  'client_name',
  'title',
  'message',
  'body',
  'type',
  'time_ago',
]);

export function notificationsSummary(value: unknown): NotificationsSummary {
  const root = Array.isArray(value) ? { data: value } : object(value);
  const rawList = Array.isArray(root.data) ? root.data : list(root, 'notifications').items;
  const countsObj = nested(root.counts);

  const items: NotificationItem[] = rawList.map((entry) => {
    const row = object(entry);
    const d = nested(row.data);
    const id =
      typeof row.id === 'number' || (typeof row.id === 'string' && row.id.trim()) ? row.id : null;
    return {
      id,
      type: text(row.type, d.type),
      title: text(row.title, d.title),
      message: text(row.message, row.body, d.message, d.body),
      isRead: row.is_read === true || row.is_read === 1 || row.read === true || !!row.read_at,
      timeAgo: text(row.time_ago, d.time_ago),
      createdAt: text(row.created_at),
      enquiryId: text(d.enquiry_id),
      clientName: text(d.client_name),
      extra: Object.entries(d)
        .filter(([k, v]) => !KNOWN_NOTIFICATION_DATA_KEYS.has(k) && text(v))
        .map(([key, v]) => ({ key, value: text(v) })),
    };
  });

  return {
    counts: {
      all: numberOrNull(countsObj.all) ?? items.length,
      unread: numberOrNull(countsObj.unread) ?? items.filter((item) => !item.isRead).length,
    },
    items,
  };
}
