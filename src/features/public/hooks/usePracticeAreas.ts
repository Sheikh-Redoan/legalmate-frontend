import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '../../../api/queryKeys';
import { publicApi } from '../services/publicApi';

export const usePracticeAreasList = () => {
  return useQuery({
    queryKey: QUERY_KEYS.practiceAreas.all(),
    queryFn: publicApi.getAllPracticeAreas,
    staleTime: 1000 * 60 * 5,
  });
};

export const useGroupwisePracticeAreas = () => {
  return useQuery({
    queryKey: QUERY_KEYS.practiceAreas.groupwise(),
    queryFn: publicApi.getGroupwisePracticeAreas,
    staleTime: 1000 * 60 * 5,
  });
};
