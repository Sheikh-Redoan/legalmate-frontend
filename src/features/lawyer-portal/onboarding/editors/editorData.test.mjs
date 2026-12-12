import assert from 'node:assert/strict';
import test from 'node:test';
import { profileDraft, profileBody, profileOverview, servicesDraft, servicesBody, feesDraft, feesBody, locationDraft, locationBody } from './editorData.ts';

test('profile upload preserves zero experience, submits name and firm_name, submits languages as text, and omits an unchanged avatar', () => {
  const profile = profileDraft({
    name: 'Sarah Jenkins',
    firm_name: 'Canary Legal Solicitors',
    avatar: null,
    bio: null,
    experience_years: 0,
    languages: ['English', 'Welsh'],
  });
  const body = profileBody(profile);
  assert.equal(body.get('name'), 'Sarah Jenkins');
  assert.equal(body.get('firm_name'), 'Canary Legal Solicitors');
  assert.equal(body.get('bio'), '');
  assert.equal(body.get('experience_years'), '0');
  assert.equal(body.get('languages'), 'English, Welsh');
  assert.equal(body.has('avatar'), false);
  assert.equal(body.has('avatarUrl'), false);
  const avatar = new File(['image'], 'portrait.webp', { type: 'image/webp' });
  assert.equal(profileBody({ ...profile, avatar }).get('avatar'), avatar);
});

test('removing an area drops only its selected specialisms from the update', () => {
  const s = servicesDraft({ available_practice_areas: [{ id: 9, name: 'A', specialisms: ['A1', 'A2'] }, { id: 3, name: 'B' }], selected_practice_areas: [{ id: 3, specialisms: ['B1'] }, { id: 9, specialisms: ['A2'] }] });
  assert.deepEqual(s.areas[0].options, ['A1', 'A2']);
  assert.deepEqual(servicesBody({ ...s, ids: [9] }), { practice_area_ids: [9], specialisms: { 9: ['A2'] } });
});

test('grouped fees retain practice-area IDs, decimal prices and optional notes in the flat request', () => {
  const service = servicesDraft({ practice_areas: [{ id: 7, name: 'A', selected: true }] });
  const row = { fee_type: 'fixed_fee', service_description: 'Advice', price: '12.75', vat_type: 'plus_vat', fee_notes: null };
  const draft = feesDraft({ fees: [{ practice_area_id: 7, fees: [row] }] }, service);
  assert.deepEqual(feesBody(draft), { fees: [{ ...row, practice_area_id: 7, price: 12.75 }] });
  assert.throws(() => feesDraft({ fees: [{ ...row, id: 17 }] }, service));
});

test('location and contact share a payload without leaking private account fields', () => {
  const result = locationDraft({ location: { office_address: 'Office', public_email: 'public@example.test', email: 'private@example.test' } });
  assert.equal(result.public_email, 'public@example.test');
  assert.equal(result.office_address, 'Office');
  assert.equal('email' in result, false);
});

test('a new solicitor can select public practice areas without preselecting them', () => {
  const draft = servicesDraft({ practice_areas: [] }, [{ id: 10, name: 'Property' }]);
  assert.deepEqual(draft.ids, []);
  assert.deepEqual(draft.areas.map(a => a.name), ['Property']);
});

test('grouped /api/solicitor/services response preserves categories, descriptions, selected areas, and specialisms', () => {
  const draft = servicesDraft([
    {
      id: 1,
      name: 'Personal Law',
      slug: 'personal-law',
      practice_areas: [
        {
          id: 1,
          name: 'Family Law',
          slug: 'family-law',
          is_selected: true,
          short_description: 'Divorce, child custody, separation and family disputes solicitors.',
          specialisms: ['Divorce & separation', 'Child arrangements'],
        },
        {
          id: 5,
          name: 'Wills, Probate & Estates',
          slug: 'wills-probate',
          is_selected: false,
          short_description: 'Estate planning and probate.',
          specialisms: [],
        },
      ],
    },
    {
      id: 2,
      name: 'Property & Real Estate',
      slug: 'property-real-estate',
      practice_areas: [
        {
          id: 2,
          name: 'Property & Conveyancing',
          slug: 'property-conveyancing',
          is_selected: false,
          short_description: 'Residential and commercial property.',
          specialisms: [],
        },
      ],
    },
  ]);

  assert.deepEqual(draft.groups.map((g) => g.name), ['Personal Law', 'Property & Real Estate']);
  assert.deepEqual(draft.ids, [1]);
  assert.deepEqual(draft.tags, { 1: ['Divorce & separation', 'Child arrangements'] });
  assert.equal(draft.areas.length, 3);
  assert.equal(draft.areas[0].shortDescription, 'Divorce, child custody, separation and family disputes solicitors.');
  assert.deepEqual(servicesBody(draft), {
    practice_area_ids: [1],
    specialisms: { 1: ['Divorce & separation', 'Child arrangements'] },
  });
});

test('/api/solicitor/fees response loads practice areas, fees, and produces clean POST payload', () => {
  const service = servicesDraft([
    {
      id: 1,
      name: 'Personal Law',
      practice_areas: [{ id: 1, name: 'Family Law', is_selected: true, specialisms: [] }],
    },
  ]);

  const draft = feesDraft(
    {
      practice_areas: [
        {
          id: 1,
          name: 'Family Law',
          slug: 'family-law',
          fees_count: 2,
          fees: [
            {
              id: 1,
              fee_type: 'fixed_fee',
              service_description: 'Uncontested divorce',
              price: 650,
              vat_type: 'plus_vat',
              fee_notes: 'Court fee charged separately.',
            },
            {
              id: 2,
              fee_type: 'hourly_rate',
              service_description: 'Financial settlement work',
              price: 235,
              vat_type: 'plus_vat',
              fee_notes: null,
            },
          ],
        },
      ],
      fees: [
        {
          id: 1,
          practice_area_id: 1,
          fee_type: 'fixed_fee',
          service_description: 'Uncontested divorce',
          price: 650,
          vat_type: 'plus_vat',
          fee_notes: 'Court fee charged separately.',
        },
        {
          id: 2,
          practice_area_id: 1,
          fee_type: 'hourly_rate',
          service_description: 'Financial settlement work',
          price: 235,
          vat_type: 'plus_vat',
          fee_notes: null,
        },
      ],
    },
    service
  );

  assert.deepEqual(draft.areas, [{ id: 1, name: 'Family Law' }]);
  assert.equal(draft.rows.length, 2);
  assert.deepEqual(feesBody(draft), {
    fees: [
      {
        practice_area_id: 1,
        fee_type: 'fixed_fee',
        service_description: 'Uncontested divorce',
        price: 650,
        vat_type: 'plus_vat',
        fee_notes: 'Court fee charged separately.',
      },
      {
        practice_area_id: 1,
        fee_type: 'hourly_rate',
        service_description: 'Financial settlement work',
        price: 235,
        vat_type: 'plus_vat',
        fee_notes: null,
      },
    ],
  });
});

test('/api/solicitor/location response loads all 7 fields and trims POST payload', () => {
  const draft = locationDraft({
    office_address: ' 1 Demo Street ',
    city: 'Manchester',
    postcode: ' M3 3AA ',
    service_area: 'Greater Manchester; video appointments UK-wide',
    public_email: 'enquiries@coleashby.example',
    phone: '0161 000 0001',
    website: ' https://coleashby.example ',
  });

  assert.deepEqual(locationBody(draft), {
    office_address: '1 Demo Street',
    city: 'Manchester',
    postcode: 'M3 3AA',
    service_area: 'Greater Manchester; video appointments UK-wide',
    public_email: 'enquiries@coleashby.example',
    phone: '0161 000 0001',
    website: 'https://coleashby.example',
  });
});

test('profileOverview parses extended /api/solicitor/profile fields including nulls, booleans, arrays, and zero metrics', () => {
  const overview = profileOverview({
    id: 12645,
    name: 'Sarah Jenkins',
    first_name: null,
    last_name: null,
    email: 'md12502077ms@gmail.com',
    public_email: null,
    phone: '+44 7700 900123',
    avatar: null,
    role: 'solicitor',
    job_title: null,
    sra_number: 'SRA-789123',
    bio: null,
    experience_years: null,
    languages: null,
    firm_name: 'Canary Legal Solicitors',
    firm_sra_number: null,
    office_address: null,
    address_line2: null,
    city: null,
    postcode: null,
    country: 'United Kingdom',
    service_area: null,
    website: null,
    practice_areas: [],
    specialisms: [],
    hourly_rate: null,
    consultation_fee: null,
    offers_free_consultation: false,
    fee_description: null,
    fees: [],
    google_place_id: null,
    google_rating: null,
    google_reviews_count: 0,
    google_sync_status: 'no_rating',
    show_google_rating: true,
    google_last_synced_at: null,
    reviews: [],
    id_document_path: null,
    practising_certificate_path: null,
    insurance_certificate_path: null,
    onboarding_step: 1,
    application_status: 'pending',
    listing_status: 'normal',
    listing_visibility: 'published',
    is_verified: false,
    is_published: false,
    profile_views: 0,
    compare_adds: 0,
    submitted_at: null,
    approved_at: null,
    created_at: '2026-12-11T12:45:09.000000Z',
    updated_at: '2026-12-11T12:45:09.000000Z',
  });

  assert.equal(overview.id, '12645');
  assert.equal(overview.email, 'md12502077ms@gmail.com');
  assert.equal(overview.country, 'United Kingdom');
  assert.equal(overview.onboarding_step, 1);
  assert.equal(overview.application_status, 'pending');
  assert.equal(overview.listing_status, 'normal');
  assert.equal(overview.listing_visibility, 'published');
  assert.equal(overview.is_verified, false);
  assert.equal(overview.is_published, false);
  assert.equal(overview.show_google_rating, true);
  assert.equal(overview.offers_free_consultation, false);
  assert.equal(overview.profile_views, 0);
  assert.equal(overview.compare_adds, 0);
  assert.equal(overview.google_reviews_count, 0);
  assert.equal(overview.google_rating, null);

  const populated = profileOverview({
    id: 99,
    name: 'Alex Morgan',
    experience_years: 0,
    practice_areas: [{ id: 1, name: 'Family Law' }],
    specialisms: { 1: ['Divorce', 'Mediation'] },
    hourly_rate: 250,
    consultation_fee: 0,
    offers_free_consultation: true,
    fees: [{ id: 5, practice_area: { name: 'Family Law' }, fee_type: 'fixed_fee', service_description: 'Initial review', price: 150, vat_type: 'plus_vat' }],
    google_rating: 4.9,
    reviews: [{ id: 8, author_name: 'Jane', rating: 5, text: 'Helpful', relative_time_description: '2 weeks ago' }],
  });

  assert.equal(populated.experience_years, 0);
  assert.deepEqual(populated.practice_areas, ['Family Law']);
  assert.deepEqual(populated.specialisms, ['Divorce', 'Mediation']);
  assert.equal(populated.hourly_rate, '250');
  assert.equal(populated.consultation_fee, '0');
  assert.equal(populated.fees[0].practiceArea, 'Family Law');
  assert.equal(populated.google_rating, 4.9);
  assert.equal(populated.reviews[0].author, 'Jane');
});
