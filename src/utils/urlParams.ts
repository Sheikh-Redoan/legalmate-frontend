import { PriceRangeBracket, SolicitorFilterParams, SolicitorSortBy } from '../types/solicitor.types';

const VALID_SORT_VALUES: SolicitorSortBy[] = [
  'best_match',
  'rating_desc',
  'price_asc',
  'price_desc',
  'recently_updated',
];

const VALID_PRICE_RANGES: PriceRangeBracket[] = [
  'under_150',
  '150_250',
  '250_350',
  'over_350',
];

export function filterParamsToSearchParams(params: SolicitorFilterParams): URLSearchParams {
  const searchParams = new URLSearchParams();

  if (params.query) searchParams.set('q', params.query);
  if (params.practiceArea) searchParams.set('practice_areas', params.practiceArea);
  if (params.location) searchParams.set('location', params.location);
  if (params.distanceMiles) searchParams.set('distance', params.distanceMiles.toString());
  if (params.feeType) searchParams.set('fee_structure', params.feeType);
  if (params.priceRange) searchParams.set('price_range', params.priceRange);
  if (params.maxHourlyRate) searchParams.set('maxRate', params.maxHourlyRate.toString());
  if (params.minRating) searchParams.set('min_rating', params.minRating.toString());
  if (params.sraVerifiedOnly) searchParams.set('sra', '1');
  if (params.freeConsultationOnly) searchParams.set('free_consultation', '1');
  if (params.videoConsultationOnly) searchParams.set('video', '1');
  if (params.legalAidOnly) searchParams.set('legalAid', '1');
  if (params.languages && params.languages.length > 0) {
    searchParams.set('lang', params.languages.join(','));
  }
  if (params.sortBy && params.sortBy !== 'best_match') {
    searchParams.set('sort_by', params.sortBy);
  }
  if (params.page && params.page > 1) searchParams.set('page', params.page.toString());

  return searchParams;
}

export function searchParamsToFilterParams(searchParams: URLSearchParams): SolicitorFilterParams {
  const languages = searchParams.get('lang')?.split(',').filter(Boolean);
  const rawSort = (searchParams.get('sort_by') || searchParams.get('sort') || 'best_match') as SolicitorSortBy;
  const sortBy: SolicitorSortBy = VALID_SORT_VALUES.includes(rawSort) ? rawSort : 'best_match';

  const rawPriceRange = searchParams.get('price_range') as PriceRangeBracket | null;
  const priceRange = rawPriceRange && VALID_PRICE_RANGES.includes(rawPriceRange) ? rawPriceRange : undefined;

  const rawRating = searchParams.get('min_rating') || searchParams.get('rating');
  const rawFreeCons = searchParams.get('free_consultation') || searchParams.get('freeCons');
  const rawFeeType = searchParams.get('fee_structure') || searchParams.get('feeType');
  const rawPractice = searchParams.get('practice_areas') || searchParams.get('practice');

  return {
    query: searchParams.get('q') || undefined,
    practiceArea: rawPractice || undefined,
    location: searchParams.get('location') || undefined,
    distanceMiles: searchParams.get('distance') ? Number(searchParams.get('distance')) : undefined,
    feeType: rawFeeType || undefined,
    priceRange,
    maxHourlyRate: searchParams.get('maxRate') ? Number(searchParams.get('maxRate')) : undefined,
    minRating: rawRating ? Number(rawRating) : undefined,
    sraVerifiedOnly: searchParams.get('sra') === '1',
    freeConsultationOnly: rawFreeCons === '1',
    videoConsultationOnly: searchParams.get('video') === '1',
    legalAidOnly: searchParams.get('legalAid') === '1',
    languages: languages && languages.length > 0 ? languages : undefined,
    sortBy,
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
  };
}
