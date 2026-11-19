import { apiClient } from '../../../api/axiosClient';
import { ENDPOINTS } from '../../../api/endpoints';
import { ClientAccountData } from '../../../types/clientPortal.types';
import { MOCK_SOLICITORS } from '../../solicitors/services/solicitorApi';

export const MOCK_CLIENT_ACCOUNT: ClientAccountData = {
  profile: {
    id: 'usr-client-001',
    fullName: 'Alex Morgan',
    email: 'alex.morgan@example.co.uk',
    phone: '07123 456789',
    postcode: 'M3 2ER',
    notificationPreferences: {
      sms: true,
      email: true,
    },
  },
  savedSolicitors: [MOCK_SOLICITORS[0], MOCK_SOLICITORS[1]],
  enquiries: [
    {
      id: 'enq-9021',
      solicitorId: MOCK_SOLICITORS[0].id,
      solicitorName: MOCK_SOLICITORS[0].name,
      firmName: MOCK_SOLICITORS[0].firmName,
      clientName: 'Alex Morgan',
      clientEmail: 'alex.morgan@example.co.uk',
      clientPhone: '07123 456789',
      practiceArea: 'Family Law & Divorce',
      preferredContactMethod: 'phone',
      summary: 'Seeking advice regarding uncontested divorce proceedings and clean break financial consent order involving jointly held residential property.',
      urgency: 'routine',
      status: 'accepted',
      createdAt: '2026-11-12T10:30:00Z',
      updatedAt: '2026-11-12T11:15:00Z',
    },
    {
      id: 'enq-8842',
      solicitorId: MOCK_SOLICITORS[1].id,
      solicitorName: MOCK_SOLICITORS[1].name,
      firmName: MOCK_SOLICITORS[1].firmName,
      clientName: 'Alex Morgan',
      clientEmail: 'alex.morgan@example.co.uk',
      clientPhone: '07123 456789',
      practiceArea: 'Conveyancing & Property',
      preferredContactMethod: 'video',
      summary: 'Looking for a conveyancing quote for leasehold flat purchase in central Manchester. Mortgage already approved in principle.',
      urgency: 'routine',
      status: 'responded',
      createdAt: '2026-11-08T14:20:00Z',
      updatedAt: '2026-11-09T09:00:00Z',
    },
  ],
  appointments: [
    {
      id: 'apt-501',
      solicitorId: MOCK_SOLICITORS[0].id,
      solicitorName: MOCK_SOLICITORS[0].name,
      firmName: MOCK_SOLICITORS[0].firmName,
      clientName: 'Alex Morgan',
      clientEmail: 'alex.morgan@example.co.uk',
      clientPhone: '07123 456789',
      date: '2026-11-25',
      timeSlot: '14:00 - 14:30',
      type: 'video',
      meetingLink: 'https://meet.legalmate.co.uk/room/lm-harriet-alex-902',
      status: 'confirmed',
      notes: 'Initial 30-minute free diagnostic consultation regarding divorce financial disclosure.',
    },
  ],
};

export const clientPortalApi = {
  getAccountData: async (): Promise<ClientAccountData> => {
    try {
      const response = await apiClient.get<ClientAccountData>(ENDPOINTS.CLIENT_PORTAL.ACCOUNT);
      return response.data;
    } catch {
      return MOCK_CLIENT_ACCOUNT;
    }
  },

  updateProfile: async (profile: Partial<ClientAccountData['profile']>): Promise<ClientAccountData['profile']> => {
    try {
      const response = await apiClient.put(ENDPOINTS.CLIENT_PORTAL.UPDATE_PROFILE, profile);
      return response.data;
    } catch {
      return { ...MOCK_CLIENT_ACCOUNT.profile, ...profile };
    }
  },
};
