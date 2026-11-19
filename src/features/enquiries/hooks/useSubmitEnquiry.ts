import { useMutation, useQueryClient } from '@tanstack/react-query';
import { enquiryApi } from '../services/enquiryApi';
import { queryKeys } from '../../../api/queryKeys';
import { EnquiryPayload } from '../../../types/enquiry.types';

export function useSubmitEnquiry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: EnquiryPayload) => enquiryApi.submitEnquiry(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.clientPortal.enquiries() });
      queryClient.invalidateQueries({ queryKey: queryKeys.lawyerPortal.enquiries() });
    },
  });
}
