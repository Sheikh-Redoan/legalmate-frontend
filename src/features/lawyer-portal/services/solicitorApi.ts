import { apiClient, apiErrorMessage } from '@/api/axiosClient';
import { ENDPOINTS } from '@/api/endpoints';

interface Envelope<T> {
  success: boolean;
  data?: T;
  message?: string;
}

function check<T>(result: Envelope<T>) {
  if (!result || typeof result.success !== 'boolean')
    throw new Error('Unexpected response from the solicitor service.');
  if (!result.success) throw new Error(apiErrorMessage(result));
}

export async function solicitorGetEnvelope<T extends Envelope<unknown>>(
  tab: string,
  params?: Record<string, string | number>
): Promise<T> {
  const { data } = await apiClient.get<T>(`${ENDPOINTS.SOLICITOR_PORTAL}/${tab}`, {
    params,
    withCredentials: false,
  });
  check(data);
  return data;
}

export async function solicitorGet<T>(
  tab: string,
  params?: Record<string, string | number>
): Promise<T> {
  const data = await solicitorGetEnvelope<Envelope<T>>(tab, params);
  if (data.data == null) throw new Error('The solicitor service returned no data.');
  return data.data;
}

export async function solicitorPostResult<T = unknown>(tab: string, body?: object | FormData) {
  const { data } = await apiClient.post<Envelope<T>>(`${ENDPOINTS.SOLICITOR_PORTAL}/${tab}`, body, {
    withCredentials: false,
    headers: body instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : undefined,
  });
  check(data);
  return { data: data.data, message: data.message };
}

export async function solicitorPost<T = unknown>(tab: string, body?: object | FormData) {
  return (await solicitorPostResult<T>(tab, body)).data;
}

export async function endSolicitorSession() {
  const { data } = await apiClient.post<Envelope<unknown>>(
    ENDPOINTS.AUTH.LOGOUT,
    {},
    { withCredentials: false }
  );
  check(data);
}
