import test from 'node:test';
import assert from 'node:assert/strict';
import { filterParamsToSearchParams, searchParamsToFilterParams } from './urlParams.ts';
import { distanceLabel, includeLocationResult } from './searchDistance.ts';

const parse = query => searchParamsToFilterParams(new URLSearchParams(query));

test('the selected place, including zero longitude, survives radius, sort and page changes', () => {
  const origin = parse('location=Newham&lat=51.53&lng=0');
  assert.equal(origin.sortBy, 'nearest');
  assert.equal(origin.distanceMiles, 25);
  const edited = { ...origin, distanceMiles: 1, sortBy: 'best_match', page: 2 };
  assert.deepEqual(parse(filterParamsToSearchParams(edited)), edited);
});

test('raw postcodes stay geographically scoped; invalid coordinate pairs never scope a nationwide search', () => {
  assert.equal(parse('location=E6+2JA&radius=999').distanceMiles, 25);
  for (const q of ['lat=51', 'lng=0', 'lat=91&lng=1', 'lat=&lng=0', 'lat=a&lng=1']) {
    const filters = parse(`${q}&sort_by=nearest&radius=5`);
    assert.deepEqual([filters.lat, filters.lng, filters.distanceMiles, filters.sortBy], [undefined, undefined, undefined, 'best_match']);
  }
});

test('location matches survive missing measurements; measured distances use the inclusive unrounded boundary', () => {
  for (const d of [-1, 1.001, 200]) assert.equal(includeLocationResult(d, 1), false);
  for (const d of [null, undefined, 0, 0.15, 1]) assert.equal(includeLocationResult(d, 1), true);
  assert.equal(includeLocationResult(null), true);
  assert.deepEqual([0, 0.15, 1, 2].map(distanceLabel), ['0.0 miles away', '0.2 miles away', '1.0 mile away', '2.0 miles away']);
});
