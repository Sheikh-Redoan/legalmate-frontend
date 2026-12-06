import type { ReactNode } from 'react';
import { Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollToTop } from '@/hooks/useScrollToTop';
import { SEOHead } from '@/components/seo/SEOHead';

export function ClientAuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  useScrollToTop();
  return (
    <main className="min-h-dvh bg-brand-900 bg-[url('/userloginBG.png')] bg-cover bg-center p-4 sm:p-5 md:grid md:grid-cols-[0.93fr_1fr] text-[#102e46]">
      <SEOHead title={title} noIndex />
      <section className="flex flex-col items-center justify-center text-center text-white px-4 py-5 md:pr-12">
        <Link
          to="/"
          className="flex items-center gap-3 md:flex-col md:gap-4 text-3xl md:text-4xl font-semibold"
        >
          <span className="grid place-items-center size-12 md:size-20 rounded-full bg-gradient-to-b from-legalBlue to-indigo-600">
            <Scale className="size-7 md:size-12" />
          </span>
          LegalMate
        </Link>
        <p className="hidden md:block mt-5 max-w-sm font-semibold">
          Find the right solicitor with confidence by comparing expertise, fees, and client reviews — all
          in one place.
        </p>
      </section>
      <section className="rounded-xl bg-white flex flex-col justify-center items-center px-4 sm:px-8 py-10 text-center">
        <h1 className="text-2xl font-serif font-bold">{title}</h1>
        {subtitle && <p className="mt-2 max-w-sm text-sm">{subtitle}</p>}
        <div className="mt-6 w-full max-w-sm rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-md text-left">
          {children}
        </div>
        {footer && <div className="mt-5 text-sm text-slate-500 [&_a]:underline [&_a]:font-semibold [&_a]:text-[#102e46]">
          {footer}
        </div>}
      </section>
    </main>
  );
}
