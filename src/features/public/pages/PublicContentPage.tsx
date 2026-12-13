import { createElement, useMemo, type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { apiClient } from '../../../api/axiosClient';
import { ENDPOINTS } from '../../../api/endpoints';
import { appConfig } from '../../../config/app.config';
import { SEOHead } from '../../../components/seo/SEOHead';
import { Accordion } from '../../../components/ui/Accordion';
import { Breadcrumbs } from '../../../components/layout/Breadcrumbs';
import type { HomepageFaq } from '../../../types/homepage.types';

type PageSlug = 'about' | 'privacy' | 'terms' | 'faqs';
interface Page {
  title: string; content: string | null;
  meta_title: string | null; meta_description: string | null;
  structured_data: { items?: HomepageFaq[]; hero_tag?: string; mission_title?: string; contact_email?: string; effective_date?: string; version?: string };
}

// Rebuild editorial markup as React elements; never mount CMS attributes or active content.
function editorialContent(html: string) {
  const template = document.createElement('template');
  template.innerHTML = html;
  function render(node: Node, key: number): ReactNode {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent;
    if (!(node instanceof Element)) return null;
    const tag = node.tagName.toLowerCase();
    if (['script', 'style', 'iframe', 'object', 'svg'].includes(tag)) return null;
    const children = Array.from(node.childNodes, render);
    if (tag === 'br') return createElement('br', { key });
    return ['h2', 'h3', 'p', 'ul', 'ol', 'li', 'strong', 'em', 'b', 'i'].includes(tag)
      ? createElement(tag, { key }, children) : children;
  }
  return Array.from(template.content.childNodes, render);
}

export function PublicContentPage({ slug }: { slug: PageSlug }) {
  const { pathname } = useLocation();
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ['public-page', slug],
    queryFn: async ({ signal }) => {
      const response = await apiClient.get<{ success: boolean; data: Page }>(ENDPOINTS.PUBLIC.PAGE(slug), { signal, withCredentials: false });
      const page = response.data.data;
      if (!response.data.success || !page?.title || (slug === 'faqs' ? !Array.isArray(page.structured_data?.items) : !page.content)) throw new Error('Page content unavailable');
      return page;
    },
  });
  const html = data?.content;
  const body = useMemo(() => html && editorialContent(html), [html]);
  if (isPending) return <p role="status" className="p-8">Loading page…</p>;
  if (isError) return <div role="alert" className="p-8">Unable to load this page. <button className="underline" onClick={() => refetch()}>Try again</button></div>;
  const details = data.structured_data;
  return <article className="mx-auto max-w-4xl px-5 py-10 space-y-5 text-slate-800">
    <SEOHead title={data.meta_title || data.title} description={data.meta_description || undefined} canonicalUrl={appConfig.siteUrl + pathname} />
    <Breadcrumbs items={[{ label: data.title }]} />
    {details.hero_tag && <p className="text-sm text-brand-700">{details.hero_tag}</p>}
    <h1 className="text-3xl font-serif font-bold">{data.title}</h1>
    {details.mission_title && <p>{details.mission_title}</p>}
    {body && <div className="space-y-4 leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h3]:font-semibold [&_ul]:list-disc [&_ol]:list-decimal [&_li]:ml-6">{body}</div>}
    {details.items && <Accordion items={details.items.map(item => ({ id: item.question, title: item.question, content: item.answer }))} />}
    {details.effective_date && <p>Effective date: {details.effective_date}</p>}
    {details.version && <p>Version: {details.version}</p>}
    {details.contact_email && <p>Contact: <a className="underline" href={`mailto:${details.contact_email}`}>{details.contact_email}</a></p>}
  </article>;
}
