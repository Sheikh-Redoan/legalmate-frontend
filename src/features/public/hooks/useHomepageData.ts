import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '../../../api/queryKeys';
import { publicApi } from '../services/publicApi';

export const useHomepageData = () => {
  return useQuery({
    queryKey: QUERY_KEYS.homepage(),
    queryFn: publicApi.getHomepageData,
    staleTime: 1000 * 60 * 5,
  });
};
