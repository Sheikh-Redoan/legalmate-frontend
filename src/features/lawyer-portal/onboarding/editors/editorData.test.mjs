import assert from 'node:assert/strict';
import test from 'node:test';
import { profileDraft, profileBody, servicesDraft, servicesBody, feesDraft, feesBody, locationDraft } from './editorData.ts';

test('profile upload preserves zero experience, submits languages as text, and omits an unchanged avatar', () => {
  const profile = profileDraft({ profile: { experience_years: 0, languages: ['English', 'Welsh'], avatar_url: '/portrait.png' } });
  const body = profileBody(profile);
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
