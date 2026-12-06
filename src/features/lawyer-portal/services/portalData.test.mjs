import assert from 'node:assert/strict';
import test from 'node:test';
import { enquiryRow, list } from './portalData.ts';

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
