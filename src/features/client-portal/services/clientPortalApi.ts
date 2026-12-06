import { apiClient } from '@/api/axiosClient';
import { ENDPOINTS } from '@/api/endpoints';
import type { ClientAccountData, ClientProfile } from '@/types/clientPortal.types';

export const clientPortalApi = {
  async getAccountData(): Promise<ClientAccountData> {
    const { data } = await apiClient.get<ClientAccountData>(ENDPOINTS.CLIENT_PORTAL.ACCOUNT, {
      withCredentials: false,
    });
    if (
      !data ||
      !Array.isArray(data.enquiries) ||
      !Array.isArray(data.appointments) ||
      !Array.isArray(data.savedSolicitors)
    ) {
      throw new Error('The account service returned an unexpected response.');
    }
    return data;
  },
  async updateProfile(profile: Pick<ClientProfile, 'fullName' | 'email' | 'phone'>) {
    const { data } = await apiClient.put<ClientProfile>(
      ENDPOINTS.CLIENT_PORTAL.UPDATE_PROFILE,
      profile,
      { withCredentials: false }
    );
    if (
      !data ||
      typeof data.fullName !== 'string' ||
      typeof data.email !== 'string' ||
      typeof data.phone !== 'string'
    ) {
      throw new Error('The server did not confirm your profile changes.');
    }
    return data;
  },
};
