import { apiErrorMessage } from '@/api/axiosClient';

export function AuthError({ error }: { error: unknown }) {
  return error ? <p role="alert" className="text-sm text-red-700">{apiErrorMessage(error)}</p> : null;
}
