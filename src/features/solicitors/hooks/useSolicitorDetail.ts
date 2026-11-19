import { useQuery } from '@tanstack/react-query';
import { solicitorApi } from '../services/solicitorApi';
import { queryKeys } from '../../../api/queryKeys';

export function useSolicitorDetail(slug: string) {
  return useQuery({
    queryKey: queryKeys.solicitors.detail(slug),
    queryFn: () => solicitorApi.getSolicitorBySlug(slug),
    enabled: Boolean(slug),
  });
}
