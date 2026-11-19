import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../../components/seo/SEOHead';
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
} from 'lucide-react';

// ─── Data ────────────────────────────────────────────────────────────────────

type AreaIcon =
  | 'family'
  | 'wills'
  | 'immigration'
  | 'property'
  | 'employment'
  | 'commercial'
  | 'injury'
  | 'criminal';

interface PracticeArea {
  name: string;
  icon: AreaIcon;
  description: string;
  topics: string[];
  linkLabel: string;
  searchParam: string;
}

interface PracticeGroup {
  group: string;
  areas: PracticeArea[];
}

const PRACTICE_AREAS: PracticeGroup[] = [
  {
    group: 'Personal',
    areas: [
      {
        name: 'Family Law',
        icon: 'family',
        description: 'Divorce, separation, child arrangements and financial settlements.',
        topics: ['Divorce & separation', 'Child arrangements', 'Financial settlements', 'Prenuptial agreements'],
        linkLabel: 'Find family law solicitors',
        searchParam: 'Family Law',
      },
      {
        name: 'Wills, Trusts & Probate',
        icon: 'wills',
        description: 'Writing a will, lasting power of attorney and estate administration.',
        topics: ['Wills', 'Lasting power of attorney', 'Probate', 'Trusts'],
        linkLabel: 'Find wills, trusts & probate solicitors',
        searchParam: 'Wills, Probate & Trusts',
      },
      {
        name: 'Immigration & Visas',
        icon: 'immigration',
        description: 'Innovator Founder, Skilled Worker, family and settlement visas.',
        topics: ['Spouse & partner visas', 'Skilled worker visas', 'Indefinite leave to remain', 'British citizenship'],
        linkLabel: 'Find immigration solicitors',
        searchParam: 'Immigration Law',
      },
    ],
  },
  {
    group: 'Property',
    areas: [
      {
        name: 'Property & Conveyancing',
        icon: 'property',
        description: 'Buying, selling, remortgaging and transferring property.',
        topics: ['Residential purchase', 'Residential sale', 'Remortgage', 'Transfer of equity'],
        linkLabel: 'Find property & conveyancing solicitors',
        searchParam: 'Conveyancing & Property',
      },
    ],
  },
  {
    group: 'Work & Business',
    areas: [
      {
        name: 'Employment Law',
        icon: 'employment',
        description: 'Unfair dismissal, settlement agreements and workplace disputes.',
        topics: ['Settlement agreements', 'Unfair dismissal', 'Discrimination', 'Redundancy'],
        linkLabel: 'Find employment law solicitors',
        searchParam: 'Employment Law',
      },
      {
        name: 'Commercial Law',
        icon: 'commercial',
        description: 'Contracts, company formation, shareholder and business disputes.',
        topics: ['Commercial contracts', 'Company formation', 'Shareholder agreements', 'Commercial disputes'],
        linkLabel: 'Find commercial law solicitors',
        searchParam: 'Commercial & Corporate',
      },
    ],
  },
  {
    group: 'Disputes',
    areas: [
      {
        name: 'Personal Injury',
        icon: 'injury',
        description: 'Road traffic, workplace and public liability injury claims.',
        topics: ['Road traffic accidents', 'Workplace injury', 'Clinical negligence', 'Slips & trips'],
        linkLabel: 'Find personal injury solicitors',
        searchParam: 'Personal Injury',
      },
      {
        name: 'Criminal Defence',
        icon: 'criminal',
        description: 'Police station advice, motoring offences and court representation.',
        topics: ['Police station advice', 'Motoring offences', 'Magistrates court', 'Crown court'],
        linkLabel: 'Find criminal defence solicitors',
        searchParam: 'Criminal Defence',
      },
    ],
  },
];

// ─── Icon component ───────────────────────────────────────────────────────────

const AreaIconEl: React.FC<{ icon: AreaIcon }> = ({ icon }) => {
  const cls = 'w-5 h-5 text-[#020DA8]';
  switch (icon) {
    case 'family':     return <Users className={cls} />;
    case 'wills':      return <FileText className={cls} />;
    case 'immigration':return <Globe className={cls} />;
    case 'property':   return <Home className={cls} />;
    case 'employment': return <Briefcase className={cls} />;
    case 'commercial': return <Building2 className={cls} />;
    case 'injury':     return <AlertTriangle className={cls} />;
    case 'criminal':   return <Scale className={cls} />;
  }
};

// ─── Card ─────────────────────────────────────────────────────────────────────

const AreaCard: React.FC<{ area: PracticeArea }> = ({ area }) => (
  <div className="p-6 bg-white rounded-xl border border-slate-200 flex flex-col gap-3 hover:shadow-sm transition-shadow duration-200">
    {/* Icon tile + name row */}
    <div className="flex items-center gap-3">
      <div className="size-10 bg-indigo-50 rounded-lg flex items-center justify-center shrink-0">
        <AreaIconEl icon={area.icon} />
      </div>
      <span className="text-sky-950 text-base font-semibold font-['Lora'] leading-6">
        {area.name}
      </span>
    </div>

    {/* Description */}
    <p className="text-slate-500 text-sm font-normal font-['Source_Sans_3'] leading-5">
      {area.description}
    </p>

    {/* Sub-topic pills */}
    <div className="flex flex-wrap gap-1.5">
      {area.topics.map((t) => (
        <span
          key={t}
          className="px-2 py-0.5 bg-slate-50 rounded-sm text-slate-600 text-xs font-normal font-['Source_Sans_3'] border border-slate-100"
        >
          {t}
        </span>
      ))}
    </div>

    {/* CTA link – pushed to bottom */}
    <div className="mt-auto pt-1">
      <Link
        to={`/solicitors?practice=${encodeURIComponent(area.searchParam)}`}
        className="inline-flex items-center gap-1.5 text-sky-950 text-sm font-semibold font-['Source_Sans_3'] hover:underline group"
      >
        {area.linkLabel}
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </div>
  </div>
);

// ─── Page ─────────────────────────────────────────────────────────────────────

export const PracticeAreasPage: React.FC = () => {
  const [query, setQuery] = useState('');

  const filtered = useMemo<PracticeGroup[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRACTICE_AREAS;
    return PRACTICE_AREAS.map((g) => ({
      ...g,
      areas: g.areas.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.topics.some((t) => t.toLowerCase().includes(q))
      ),
    })).filter((g) => g.areas.length > 0);
  }, [query]);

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

          {/* ── Search ── */}
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search, e.g. 'divorce' or 'visa'"
              className="w-full h-11 pl-10 pr-4 bg-white rounded-lg border border-slate-200 text-sm font-['Source_Sans_3'] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#020DA8]/30 focus:border-[#020DA8] transition"
            />
          </div>

          {/* ── Practice area groups ── */}
          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-slate-500 font-['Source_Sans_3']">
                No practice areas found for "<span className="font-semibold text-sky-950">{query}</span>".
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-10">
              {filtered.map((group) => (
                <section key={group.group} className="flex flex-col gap-4">
                  {/* Group heading */}
                  <h2 className="text-sky-950 text-lg font-bold font-['Source_Sans_3']">
                    {group.group}
                  </h2>

                  {/* Cards grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {group.areas.map((area) => (
                      <AreaCard key={area.name} area={area} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default PracticeAreasPage;
