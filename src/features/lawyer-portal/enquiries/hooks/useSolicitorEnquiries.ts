import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/api/queryKeys';
import { useAuthStore } from '@/stores/useAuthStore';
import { solicitorEnquiriesApi } from '../services/solicitorEnquiriesApi';
import type {
  SolicitorEnquiriesQueryParams,
  SolicitorEnquiryDetail,
  SolicitorEnquiryStatus,
} from '../types/solicitorEnquiry.types';
import { getStatusBadgeLabel } from '../utils/enquiryUi';

function solicitorEnquiriesRootKey(userId: string | undefined) {
  return ['solicitor', userId, 'enquiries'] as const;
}

export function useSolicitorEnquiries(params: SolicitorEnquiriesQueryParams) {
  const userId = useAuthStore((s) => s.user?.id);

  return useQuery({
    queryKey: [...solicitorEnquiriesRootKey(userId), 'list', params] as const,
    queryFn: () => solicitorEnquiriesApi.getEnquiries(params),
    placeholderData: (previousData) => previousData,
    retry: false,
  });
}

export function useSolicitorEnquiryDetail(id: string) {
  const userId = useAuthStore((s) => s.user?.id);

  return useQuery({
    queryKey: [...solicitorEnquiriesRootKey(userId), 'detail', id] as const,
    queryFn: () => solicitorEnquiriesApi.getEnquiryById(id),
    enabled: Boolean(id),
    retry: false,
  });
}

function useInvalidateEnquiries(id: string) {
  const userId = useAuthStore((s) => s.user?.id);
  const queryClient = useQueryClient();

  return async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: solicitorEnquiriesRootKey(userId) }),
      queryClient.invalidateQueries({ queryKey: ['solicitor', userId, 'dashboard'] }),
      queryClient.invalidateQueries({ queryKey: queryKeys.lawyerPortal.enquiries() }),
      queryClient.invalidateQueries({ queryKey: queryKeys.lawyerPortal.enquiryDetail(id) }),
    ]);
  };
}

export function useUpdateEnquiryStatus(id: string) {
  const userId = useAuthStore((s) => s.user?.id);
  const queryClient = useQueryClient();
  const invalidate = useInvalidateEnquiries(id);

  return useMutation({
    mutationFn: (status: SolicitorEnquiryStatus) =>
      solicitorEnquiriesApi.updateStatus(id, status),
    onSuccess: async (res) => {
      queryClient.setQueryData<SolicitorEnquiryDetail>(
        [...solicitorEnquiriesRootKey(userId), 'detail', id],
        (prev) =>
          prev
            ? {
                ...prev,
                status: res.status,
                status_badge: getStatusBadgeLabel(res.status),
              }
            : prev
      );
      await invalidate();
    },
  });
}

export function useSaveEnquiryNote(id: string) {
  const userId = useAuthStore((s) => s.user?.id);
  const queryClient = useQueryClient();
  const invalidate = useInvalidateEnquiries(id);

  return useMutation({
    mutationFn: (note: string) => solicitorEnquiriesApi.saveNote(id, note),
    onSuccess: async (_, note) => {
      queryClient.setQueryData<SolicitorEnquiryDetail>(
        [...solicitorEnquiriesRootKey(userId), 'detail', id],
        (prev) => (prev ? { ...prev, private_notes: note } : prev)
      );
      await invalidate();
    },
  });
}

export function useSetEnquiryOutcome(id: string) {
  const userId = useAuthStore((s) => s.user?.id);
  const queryClient = useQueryClient();
  const invalidate = useInvalidateEnquiries(id);

  return useMutation({
    mutationFn: (outcome: string) => solicitorEnquiriesApi.setOutcome(id, outcome),
    onSuccess: async (res, submittedOutcome) => {
      queryClient.setQueryData<SolicitorEnquiryDetail>(
        [...solicitorEnquiriesRootKey(userId), 'detail', id],
        (prev) =>
          prev
            ? {
                ...prev,
                status: 'closed',
                status_badge: 'Closed',
                outcome: res.outcome ?? submittedOutcome,
              }
            : prev
      );
      await invalidate();
    },
  });
}
