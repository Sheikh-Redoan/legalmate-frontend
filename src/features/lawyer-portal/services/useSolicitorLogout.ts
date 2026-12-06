import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/useAuthStore';
import { endSolicitorSession } from './solicitorApi';

export function useSolicitorLogout() {
  const cache = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: endSolicitorSession,
    onSuccess: () => {
      useAuthStore.getState().logout();
      cache.clear();
      navigate('/solicitor/login', { replace: true });
    },
  });
}
