import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '../../../api/queryKeys';
import { publicApi } from '../services/publicApi';

export const useForSolicitorsData = () => {
  return useQuery({
    queryKey: QUERY_KEYS.forSolicitors(),
    queryFn: publicApi.getForSolicitorsData,
    staleTime: 1000 * 60 * 5,
  });
};
