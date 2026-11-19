import { SolicitorFilterParams } from '../types/solicitor.types';

export function filterParamsToSearchParams(params: SolicitorFilterParams): URLSearchParams {
  const searchParams = new URLSearchParams();

  if (params.query) searchParams.set('q', params.query);
  if (params.practiceArea) searchParams.set('practice', params.practiceArea);
  if (params.location) searchParams.set('location', params.location);
  if (params.distanceMiles) searchParams.set('distance', params.distanceMiles.toString());
  if (params.feeType) searchParams.set('feeType', params.feeType);
  if (params.maxHourlyRate) searchParams.set('maxRate', params.maxHourlyRate.toString());
  if (params.minRating) searchParams.set('rating', params.minRating.toString());
  if (params.sraVerifiedOnly) searchParams.set('sra', '1');
  if (params.freeConsultationOnly) searchParams.set('freeCons', '1');
  if (params.videoConsultationOnly) searchParams.set('video', '1');
  if (params.legalAidOnly) searchParams.set('legalAid', '1');
  if (params.languages && params.languages.length > 0) {
    searchParams.set('lang', params.languages.join(','));
  }
  if (params.sortBy) searchParams.set('sort', params.sortBy);
  if (params.page && params.page > 1) searchParams.set('page', params.page.toString());

  return searchParams;
}

export function searchParamsToFilterParams(searchParams: URLSearchParams): SolicitorFilterParams {
  const languages = searchParams.get('lang')?.split(',').filter(Boolean);

  return {
    query: searchParams.get('q') || undefined,
    practiceArea: searchParams.get('practice') || undefined,
    location: searchParams.get('location') || undefined,
    distanceMiles: searchParams.get('distance') ? Number(searchParams.get('distance')) : undefined,
    feeType: searchParams.get('feeType') || undefined,
    maxHourlyRate: searchParams.get('maxRate') ? Number(searchParams.get('maxRate')) : undefined,
    minRating: searchParams.get('rating') ? Number(searchParams.get('rating')) : undefined,
    sraVerifiedOnly: searchParams.get('sra') === '1',
    freeConsultationOnly: searchParams.get('freeCons') === '1',
    videoConsultationOnly: searchParams.get('video') === '1',
    legalAidOnly: searchParams.get('legalAid') === '1',
    languages: languages && languages.length > 0 ? languages : undefined,
    sortBy: (searchParams.get('sort') as any) || 'recommended',
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
  };
}
