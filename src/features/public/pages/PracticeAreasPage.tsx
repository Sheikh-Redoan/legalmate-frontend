import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../../components/seo/SEOHead';
import { Skeleton } from '../../../components/ui/Skeleton';
import { Button } from '../../../components/ui/Button';
import {
  Search,
  Users,
  FileText,
  Globe,
  Home,
  Briefcase,
  Building2,
  AlertTriangle,
  Scale,
  ArrowRight,
  X,
} from 'lucide-react';
import {
  useGroupwisePracticeAreas,
  usePracticeAreasList,
} from '../hooks/usePracticeAreas';
import {
  ApiGroupPracticeArea,
  ApiPracticeCategoryGroup,
} from '../../../types/practiceArea.types';

// ─── Icon helper ──────────────────────────────────────────────────────────────

const getAreaIcon = (slug: string) => {
  const cls = 'w-5 h-5 text-[#020DA8]';
  switch (slug) {
    case 'family-law':
    case 'family-law-divorce':
      return <Users className={cls} />;
    case 'wills-probate':
    case 'wills-probate-trusts':
      return <FileText className={cls} />;
    case 'immigration-visas':
    case 'immigration-law':
      return <Globe className={cls} />;
    case 'property-conveyancing':
    case 'conveyancing-property':
      return <Home className={cls} />;
    case 'employment-law':
      return <Briefcase className={cls} />;
    case 'commercial-litigation':
    case 'commercial-corporate':
      return <Building2 className={cls} />;
    case 'personal-injury':
      return <AlertTriangle className={cls} />;
    case 'criminal-defence':
    default:
      return <Scale className={cls} />;
  }
};

// ─── Card ─────────────────────────────────────────────────────────────────────

const AreaCard: React.FC<{ area: ApiGroupPracticeArea }> = ({ area }) => {
  const imgSrc = area.image_url || area.image;

  return (
    <div className="p-6 bg-white rounded-xl border border-slate-200 flex flex-col gap-3 hover:border-[#020DA8]/35 hover:shadow-sm transition-all duration-200">
      {/* Icon tile + name + solicitor count row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="size-10 bg-indigo-50 rounded-lg flex items-center justify-center shrink-0 overflow-hidden">
            {imgSrc ? (
              <img src={imgSrc} alt={area.name} className="w-full h-full object-cover" />
            ) : (
              getAreaIcon(area.slug)
            )}
          </div>
          <span className="text-sky-950 text-base font-semibold font-['Lora'] leading-6 truncate">
            {area.name}
          </span>
        </div>

        <span className="px-2 py-0.5 bg-slate-100 rounded-md border border-slate-200 text-slate-600 text-xs font-medium font-['Source_Sans_3'] shrink-0">
          {area.solicitors_count} {area.solicitors_count === 1 ? 'solicitor' : 'solicitors'}
        </span>
      </div>

      {/* Description */}
      <p className="text-slate-500 text-sm font-normal font-['Source_Sans_3'] leading-5">
        {area.description}
      </p>

      {/* CTA link – pushed to bottom */}
      <div className="mt-auto pt-2">
        <Link
          to={`/solicitors?practice_areas=${encodeURIComponent(area.slug)}`}
          className="inline-flex items-center gap-1.5 text-sky-950 hover:text-[#020DA8] text-sm font-semibold font-['Source_Sans_3'] hover:underline group transition-colors"
        >
          <span>Find {area.name.toLowerCase()} solicitors</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export const PracticeAreasPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>('all');

  const {
    data: groups = [],
    isLoading: isGroupsLoading,
    isError: isGroupsError,
    refetch: refetchGroups,
  } = useGroupwisePracticeAreas();

  const { data: allAreas = [] } = usePracticeAreasList();

  // Derive unique categories from /api/practice-areas (fallback to groupwise list)
  const categories = useMemo(() => {
    const map = new Map<string, { name: string; slug: string }>();
    allAreas.forEach((area) => {
      if (area.practice_category) {
        map.set(area.practice_category.slug, {
          name: area.practice_category.name,
          slug: area.practice_category.slug,
        });
      }
    });
    if (map.size === 0) {
      groups.forEach((g) => {
        map.set(g.slug, { name: g.name, slug: g.slug });
      });
    }
    return Array.from(map.values());
  }, [allAreas, groups]);

  const filtered = useMemo<ApiPracticeCategoryGroup[]>(() => {
    const q = query.trim().toLowerCase();

    return groups
      .filter((g) => selectedCategorySlug === 'all' || g.slug === selectedCategorySlug)
      .map((g) => ({
        ...g,
        practice_areas: g.practice_areas.filter((a) => {
          if (!q) return true;
          return (
            a.name.toLowerCase().includes(q) ||
            a.description.toLowerCase().includes(q) ||
            a.category_group.toLowerCase().includes(q) ||
            g.name.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((g) => g.practice_areas.length > 0);
  }, [groups, query, selectedCategorySlug]);

  return (
    <>
      <SEOHead
        title="UK Legal Practice Areas & Law Categories"
        description="Browse all legal practice areas across England & Wales: Family Law, Residential Conveyancing, Wills & Probate, Employment, Corporate, and Criminal Defence."
        canonicalUrl="https://legalmate.co.uk/practice-areas"
      />

      <div className="min-h-screen bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 flex flex-col gap-6">
          {/* ── Breadcrumbs ── */}
          <nav className="flex items-center gap-1.5" aria-label="Breadcrumb">
            <Link
              to="/"
              className="text-gray-500 text-xs font-semibold font-['Source_Sans_3'] hover:text-[#020DA8] transition-colors"
            >
              Home
            </Link>
            <span className="text-gray-500 text-xs font-['Plus_Jakarta_Sans']">/</span>
            <span className="text-black text-xs font-semibold font-['Source_Sans_3']">
              Practice Areas
            </span>
          </nav>

          {/* ── Hero ── */}
          <div className="flex flex-col gap-3">
            <h1 className="text-sky-950 text-4xl sm:text-5xl font-bold font-['Lora'] leading-tight sm:leading-[55px]">
              Practice areas
            </h1>
            <p className="text-slate-600 text-base sm:text-lg font-normal font-['Source_Sans_3'] leading-7 max-w-2xl">
              Find the type of legal help you need, then compare solicitors who list that service near you.
            </p>
          </div>

          {/* ── Search & Category Pills ── */}
          <div className="flex flex-col gap-4">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search, e.g. 'divorce' or 'visa'"
                className="w-full h-11 pl-10 pr-10 bg-white rounded-lg border border-slate-200 text-sm font-['Source_Sans_3'] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#020DA8]/30 focus:border-[#020DA8] transition"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {categories.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategorySlug('all')}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium font-['Source_Sans_3'] border transition-colors cursor-pointer ${
                    selectedCategorySlug === 'all'
                      ? 'bg-[#020DA8] border-[#020DA8] text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  All categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setSelectedCategorySlug(cat.slug)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium font-['Source_Sans_3'] border transition-colors cursor-pointer ${
                      selectedCategorySlug === cat.slug
                        ? 'bg-[#020DA8] border-[#020DA8] text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Loading State ── */}
          {isGroupsLoading && (
            <div className="flex flex-col gap-10">
              {[1, 2].map((groupIdx) => (
                <div key={groupIdx} className="flex flex-col gap-4">
                  <Skeleton className="h-6 w-44" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3].map((cardIdx) => (
                      <div
                        key={cardIdx}
                        className="p-6 bg-white rounded-xl border border-slate-200 flex flex-col gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <Skeleton className="size-10 rounded-lg" />
                          <Skeleton className="h-5 w-40" />
                        </div>
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                        <Skeleton className="h-4 w-36 mt-2" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── Error State ── */}
          {!isGroupsLoading && isGroupsError && (
            <div className="bg-white rounded-2xl border border-red-200 p-10 text-center my-4">
              <h3 className="text-lg font-bold font-['Lora'] text-slate-900">
                Unable to Load Practice Areas
              </h3>
              <p className="text-sm text-slate-500 mt-2 font-['Source_Sans_3']">
                There was a problem loading practice areas from the server.
              </p>
              <div className="mt-5">
                <Button variant="primary" size="sm" onClick={() => refetchGroups()}>
                  Try Again
                </Button>
              </div>
            </div>
          )}

          {/* ── Practice area groups ── */}
          {!isGroupsLoading && !isGroupsError && filtered.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-slate-500 font-['Source_Sans_3']">
                No practice areas found
                {query ? (
                  <>
                    {' '}
                    for &ldquo;<span className="font-semibold text-sky-950">{query}</span>&rdquo;
                  </>
                ) : null}
                .
              </p>
              {(query || selectedCategorySlug !== 'all') && (
                <div className="mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setQuery('');
                      setSelectedCategorySlug('all');
                    }}
                  >
                    Clear filters
                  </Button>
                </div>
              )}
            </div>
          ) : (
            !isGroupsLoading &&
            !isGroupsError && (
              <div className="flex flex-col gap-10">
                {filtered.map((group) => (
                  <section key={group.id} className="flex flex-col gap-4">
                    {/* Group heading */}
                    <div className="flex flex-col gap-1">
                      <h2 className="text-sky-950 text-lg font-bold font-['Source_Sans_3']">
                        {group.name}
                      </h2>
                      {group.description && (
                        <p className="text-slate-500 text-sm font-['Source_Sans_3']">
                          {group.description}
                        </p>
                      )}
                    </div>

                    {/* Cards grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {group.practice_areas.map((area) => (
                        <AreaCard key={area.id} area={area} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )
          )}
        </div>
      </div>
    </>
  );
};

export default PracticeAreasPage;
