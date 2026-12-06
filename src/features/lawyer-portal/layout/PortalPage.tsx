import type { ReactNode } from 'react';
import { SEOHead } from '@/components/seo/SEOHead';
import { apiErrorMessage } from '@/api/axiosClient';

export function PortalPage({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-screen-2xl space-y-5 p-4 sm:p-6 text-[#102d46]">
      <SEOHead title={title} noIndex />
      <header className="flex flex-wrap justify-between items-start gap-3">
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          {description && <p className="mt-1.5 text-sm text-slate-500">{description}</p>}
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}
export function QueryState<T>({
  query,
  children,
}: {
  query: { data?: T; error: unknown; refetch: () => unknown };
  children: (data: T) => ReactNode;
}) {
  if (query.error)
    return (
      <div role="alert" className="rounded-xl bg-white border p-5">
        {apiErrorMessage(query.error)}{' '}
        <button className="underline text-legalBlue" onClick={() => query.refetch()}>
          Try again
        </button>
      </div>
    );
  if (query.data === undefined) return <p role="status">Loading…</p>;
  return <>{children(query.data)}</>;
}
export function ActionError({ error }: { error: unknown }) {
  return error ? (
    <p role="alert" className="mt-2 text-sm text-red-700">
      {apiErrorMessage(error)}
    </p>
  ) : null;
}
export const panel = 'bg-white border border-slate-200 rounded-xl p-5';
