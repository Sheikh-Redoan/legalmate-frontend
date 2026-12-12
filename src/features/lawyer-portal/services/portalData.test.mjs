import assert from 'node:assert/strict';
import test from 'node:test';
import {
  accountSettingsSummary,
  dashboardSummary,
  enquiryRow,
  list,
  mergeReviewsRefresh,
  notificationsSummary,
  reviewsSummary,
} from './portalData.ts';

test('enquiry pages preserve pagination and the client contact used by reply links', () => {
  const data = { enquiries: { data: [{ id: 12, client: { name: 'Test client', email: 'test@example.invalid' }, practice_area: { name: 'Family' } }], last_page: 3 } };
  const page = list(data, 'enquiries');
  const row = enquiryRow(page.items[0]);
  assert.equal(page.pages, 3);
  assert.deepEqual([row.id, row.name, row.email, row.area], ['12', 'Test client', 'test@example.invalid', 'Family']);
});

test('an unexpected list response is not presented as an empty inbox', () => {
  assert.deepEqual(list({ notifications: [] }, 'notifications').items, []);
  assert.throws(() => list({ message: 'Service unavailable' }, 'notifications'));
});

test('dashboardSummary parses /api/solicitor/dashboard fields, checklist object, preview, and zero activity counts', () => {
  const summary = dashboardSummary({
    first_name: 'Sarah',
    name: 'Sarah Jenkins',
    avatar: null,
    is_live: false,
    listing_status: 'Pending',
    listing_visibility: 'published',
    profile_completion: 14,
    last_updated: '11 Dec 2026, 02:26',
    checklist: {
      professional_introduction: false,
      profile_photo: false,
      practice_areas: false,
      fee_information: false,
      office_postcode: false,
      website: false,
      regulatory_identifier: true,
    },
    public_listing_preview: {
      id: 12638,
      name: 'Sarah Jenkins',
      firm_name: 'Canary Legal Solicitors',
      location: '',
      city: null,
      postcode: null,
      avatar: null,
      practice_area: null,
      bio: null,
      fee_highlight: null,
      profile_url: '/solicitors/12638',
    },
    activity: {
      profile_views: 0,
      enquiries: 0,
      compare_adds: 0,
    },
  });

  assert.equal(summary.firstName, 'Sarah');
  assert.equal(summary.name, 'Sarah Jenkins');
  assert.equal(summary.isLive, false);
  assert.equal(summary.status, 'Pending');
  assert.equal(summary.visibility, 'published');
  assert.equal(summary.percent, 14);
  assert.equal(summary.updated, '11 Dec 2026, 02:26');
  assert.equal(summary.checklist.length, 7);
  assert.deepEqual(summary.checklist[0], {
    key: 'professional_introduction',
    label: 'Professional introduction',
    done: false,
    to: '../profile',
  });
  assert.deepEqual(summary.checklist[6], {
    key: 'regulatory_identifier',
    label: 'Regulatory identifier',
    done: true,
    to: '../profile',
  });
  assert.deepEqual(summary.preview, {
    id: '12638',
    name: 'Sarah Jenkins',
    firm: 'Canary Legal Solicitors',
    location: '',
    city: '',
    postcode: '',
    avatar: '',
    practiceArea: '',
    bio: '',
    feeHighlight: '',
    profileUrl: '/solicitors/12638',
  });
  assert.deepEqual(summary.activity, {
    views: 0,
    enquiries: 0,
    compareAdds: 0,
  });
});

test('dashboardSummary formats populated preview details and preserves zero completion', () => {
  const summary = dashboardSummary({
    name: 'Alex Morgan',
    is_live: true,
    listing_status: 'Live',
    profile_completion: 0,
    public_listing_preview: {
      id: 42,
      city: 'London',
      postcode: 'EC2N 1HQ',
      practice_area: 'Family Law',
      fee_highlight: 'Fixed fee from £250',
      bio: 'Experienced family solicitor.',
    },
    activity: {
      profile_views: 120,
      enquiries: 5,
      compare_adds: 9,
    },
  });

  assert.equal(summary.firstName, 'Alex');
  assert.equal(summary.percent, 0);
  assert.equal(summary.preview.location, 'London, EC2N 1HQ');
  assert.equal(summary.preview.practiceArea, 'Family Law');
  assert.equal(summary.preview.feeHighlight, 'Fixed fee from £250');
  assert.equal(summary.preview.profileUrl, '/solicitors/42');
  assert.deepEqual(summary.activity, { views: 120, enquiries: 5, compareAdds: 9 });
});

test('reviewsSummary parses /api/solicitor/reviews fields and mergeReviewsRefresh updates summary', () => {
  const summary = reviewsSummary({
    google_place_id: null,
    google_rating: 5,
    google_reviews_count: 0,
    google_sync_status: 'no_rating',
    show_google_rating: true,
    last_refreshed: 'Never',
    reviews: [],
  });

  assert.deepEqual(summary, {
    placeId: '',
    rating: 5,
    count: 0,
    lastRefreshed: 'Never',
    status: 'no_rating',
    showRating: true,
    items: [],
  });

  const updated = mergeReviewsRefresh(summary, {
    google_rating: 0,
    google_reviews_count: 0,
    last_refreshed: 'Just now',
  });

  assert.equal(updated.rating, 0);
  assert.equal(updated.count, 0);
  assert.equal(updated.lastRefreshed, 'Just now');
  assert.equal(updated.status, 'no_rating');
  assert.equal(updated.showRating, true);
});

test('accountSettingsSummary parses /api/solicitor/account-settings including is_email_verified and active_sessions', () => {
  const summary = accountSettingsSummary({
    contact_name: 'Shakhawat',
    login_email: 'darkterminal0@gmail.com',
    is_email_verified: true,
    active_sessions: [
      {
        device: 'Chrome on Windows · Current session',
        last_active: 'Active now',
      },
    ],
  });

  assert.deepEqual(summary, {
    name: 'Shakhawat',
    email: 'darkterminal0@gmail.com',
    verified: true,
    activeSessions: [
      {
        device: 'Chrome on Windows · Current session',
        lastActive: 'Active now',
      },
    ],
  });
});

test('notificationsSummary parses counts, type, time_ago, and nested data from /api/solicitor/notifications envelope', () => {
  const summary = notificationsSummary({
    success: true,
    counts: {
      all: 1,
      unread: 1,
    },
    data: [
      {
        id: 2,
        type: 'enquiry',
        title: 'New enquiry received',
        message: 'Alice Walker - Enquiry regarding Family Law',
        is_read: false,
        data: {
          enquiry_id: 2,
          client_name: 'Alice Walker',
          practice_area: 'Family Law',
        },
        time_ago: '23 hours ago',
      },
    ],
  });

  assert.deepEqual(summary.counts, { all: 1, unread: 1 });
  assert.equal(summary.items.length, 1);
  assert.deepEqual(summary.items[0], {
    id: 2,
    type: 'enquiry',
    title: 'New enquiry received',
    message: 'Alice Walker - Enquiry regarding Family Law',
    isRead: false,
    timeAgo: '23 hours ago',
    createdAt: '',
    enquiryId: '2',
    clientName: 'Alice Walker',
    extra: [{ key: 'practice_area', value: 'Family Law' }],
  });
});
