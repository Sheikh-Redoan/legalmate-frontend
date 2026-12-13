import { useSearchParams } from 'react-router-dom';
import type { SolicitorFilterParams } from '../../../types/solicitor.types';
import { filterParamsToSearchParams, searchParamsToFilterParams } from '../../../utils/urlParams';

export function useDirectoryFilters() {
  const [params, setParams] = useSearchParams();
  const filters = searchParamsToFilterParams(params);
  const setFilters = (changes: Partial<SolicitorFilterParams>) =>
    setParams(filterParamsToSearchParams({ ...filters, ...changes }));
  return {
    filters, setFilters,
    setFilter: <K extends keyof SolicitorFilterParams>(key: K, value: SolicitorFilterParams[K]) =>
      setFilters({ [key]: value, page: 1 }),
    resetFilters: () => setParams({}),
  };
}
