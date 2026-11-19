import { useQuery } from '@tanstack/react-query';
import { solicitorApi } from '../services/solicitorApi';
import { queryKeys } from '../../../api/queryKeys';
import { SolicitorFilterParams } from '../../../types/solicitor.types';

export function useSolicitorSearch(params?: SolicitorFilterParams) {
  return useQuery({
    queryKey: queryKeys.solicitors.list(params),
    queryFn: () => solicitorApi.searchSolicitors(params),
    placeholderData: (previousData) => previousData,
  });
}
