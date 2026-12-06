import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/stores/useAuthStore';
import { solicitorGet, solicitorPost } from './solicitorApi';

export function usePortalData<T>(
  tab: string,
  parse: (data: unknown) => T,
  params?: Record<string, string | number>
) {
  const id = useAuthStore((s) => s.user?.id);
  return useQuery({
    queryKey: ['solicitor', id, tab, params],
    queryFn: async () => parse(await solicitorGet(tab, params)),
    retry: false,
  });
}

export function usePortalAction() {
  const id = useAuthStore((s) => s.user?.id);
  const cache = useQueryClient();
  return useMutation({
    mutationFn: ({ path, body }: { path: string; body?: object }) => solicitorPost(path, body),
    onSuccess: () => cache.invalidateQueries({ queryKey: ['solicitor', id] }),
  });
}
