import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../../components/seo/SEOHead';
import {
  Search,
  Briefcase,
  FileText,
  Star,
  Inbox,
  LayoutGrid,
  ArrowRight,
  CheckCircle,
  UserCheck,
} from 'lucide-react';

// ─── WHY JOIN DATA ────────────────────────────────────────────────────────────

const WHY_JOIN = [
  {
    icon: <Search className="w-5 h-5 text-[#020DA8]" />,
    title: 'Reach potential clients',
    desc: 'Appear in searches by people actively looking for help in your practice areas and location.',
  },
  {
    icon: <UserCheck className="w-5 h-5 text-[#020DA8]" />,
    title: 'Showcase your expertise',
    desc: 'A professional profile with your SRA verification, team, accreditations and languages.',
  },
  {
    icon: <FileText className="w-5 h-5 text-[#020DA8]" />,
    title: 'Display practice areas and pricing',
    desc: 'Publish multiple service-specific fees, shown consistently + VAT so clients can compare.',
  },
  {
    icon: <Star className="w-5 h-5 text-[#020DA8]" />,
    title: 'Build visibility with Google Reviews',
    desc: 'Your genuine Google rating and review count are displayed on your listing.',
  },
  {
    icon: <Inbox className="w-5 h-5 text-[#020DA8]" />,
    title: 'Receive client enquiries',
    desc: 'Enquiries and video consultation requests arrive in your portal and by email.',
  },
  {
    icon: <LayoutGrid className="w-5 h-5 text-[#020DA8]" />,
    title: 'Manage your listing',
    desc: 'Update your profile, services, prices and availability whenever you need to.',
  },
];

// ─── STEPS DATA ───────────────────────────────────────────────────────────────

const STEPS = [
  {
    num: 'STEP 1',
    icon: <Briefcase className="w-6 h-6 text-white" />,
    title: 'Register your firm',
    desc: 'Create your account with your firm details and SRA number.',
  },
  {
    num: 'STEP 2',
    icon: <FileText className="w-6 h-6 text-white" />,
    title: 'Complete your profile',
    desc: 'Add practice areas, services, fees + VAT and availability.',
  },
  {
    num: 'STEP 3',
    icon: <CheckCircle className="w-6 h-6 text-white" />,
    title: 'Get verified',
    desc: 'We verify your SRA number and publish your listing.',
  },
];

// ─── PAGE ────────────────────────────────────────────────────────────────────

export const ForSolicitorsPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="For UK Solicitors & Law Firms — Join LegalMate"
        description="Join LegalMate to connect directly with clients seeking transparent legal services. SRA verification, Google Reviews sync, and direct client enquiries."
        canonicalUrl="https://legalmate.co.uk/for-solicitors"
      />

      {/* ════════════════════════════════════════════════
          SECTION 1 — HERO BANNER
      ════════════════════════════════════════════════ */}
      <section
        className="relative w-full overflow-hidden bg-[#0B1B30]"
        style={{
          backgroundImage: `url('/For solicitorsBG.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
        }}
      >
        {/* dark overlay */}
        <div className="absolute inset-0 bg-[#102A43]/70" />

        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

            {/* ── Left copy ── */}
            <div className="flex flex-col items-start gap-5 max-w-xl w-full">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-[70px] outline outline-1 outline-white/60 backdrop-blur-sm">
                <CheckCircle className="w-3.5 h-3.5 text-white shrink-0" />
                <span className="text-white text-sm font-normal font-['Source_Sans_3'] capitalize tracking-wide">
                  FOR SRA-REGULATED SOLICITORS
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-white text-4xl sm:text-5xl font-semibold font-['Lora'] leading-tight">
                Join LegalMate and Connect With Clients Looking for your Expertise
              </h1>

              {/* Subtext */}
              <p className="text-white text-lg sm:text-xl font-normal font-['Source_Sans_3'] leading-relaxed">
                Create a transparent, verified listing that shows clients exactly what you
                offer, what it costs and what your clients say about you.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/solicitor/register"
                  className="inline-flex items-center gap-2 h-12 px-7 bg-white rounded-lg shadow-sm text-slate-900 text-base font-semibold font-['Source_Sans_3'] leading-6 hover:bg-slate-100 transition-colors"
                >
                  Join LegalMate
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/solicitor/login"
                  className="inline-flex items-center gap-2 h-12 px-7 bg-white/10 rounded-lg outline outline-[0.77px] outline-white/20 text-white text-base font-semibold font-['Source_Sans_3'] leading-6 hover:bg-white/20 transition-colors"
                >
                  Solicitor Sign In
                </Link>
              </div>
            </div>

            {/* ── Right — listing preview card ── */}
            <div className="w-full max-w-sm lg:max-w-md xl:max-w-lg shrink-0">
              <div className="p-2 bg-white rounded-xl shadow-2xl flex flex-col gap-2">
                {/* Traffic light dots */}
                <div className="flex items-center gap-2 px-1 pt-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                </div>

                {/* Card body */}
                <div className="p-6 bg-white rounded-2xl shadow-2xl flex flex-col gap-5">
                  {/* Label */}
                  <p className="text-slate-500 text-sm font-bold font-['Source_Sans_3'] uppercase leading-5 tracking-wide">
                    Your listing preview
                  </p>

                  {/* Firm header */}
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-sky-950 rounded-xl flex items-center justify-center shrink-0">
                      <span className="text-white text-xl font-semibold font-['Lora'] leading-7">YF</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sky-950 text-lg font-semibold font-['Lora'] leading-7">
                        Your Firm Solicitors
                      </span>
                      <span className="text-emerald-700 text-sm font-semibold font-['Source_Sans_3'] leading-5">
                        SRA verified · Verified listing
                      </span>
                    </div>
                  </div>

                  {/* Fee rows */}
                  <div className="flex flex-col gap-2.5">
                    {[
                      { label: 'Initial Consultation', price: '£120 + VAT' },
                      { label: 'Fixed-fee Service',    price: '£650 + VAT' },
                      { label: 'Hourly Rate',          price: '£200 + VAT' },
                    ].map(({ label, price }) => (
                      <div
                        key={label}
                        className="flex items-center justify-between px-3.5 py-2.5 bg-slate-100 rounded-lg"
                      >
                        <span className="text-slate-800 text-base font-normal font-['Source_Sans_3'] leading-6">
                          {label}
                        </span>
                        <span className="text-sky-950 text-base font-semibold font-['Source_Sans_3'] leading-6">
                          {price}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Stats row */}
                  <div className="border-t border-slate-200 pt-5 grid grid-cols-2 gap-4">
                    <div className="flex flex-col items-center">
                      <span className="text-sky-950 text-2xl font-semibold font-['Lora'] leading-8">
                        Enquiries
                      </span>
                      <span className="text-slate-500 text-sm font-normal font-['Source_Sans_3'] leading-5">
                        direct to your inbox
                      </span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-sky-950 text-2xl font-semibold font-['Lora'] leading-8">
                        Bookings
                      </span>
                      <span className="text-slate-500 text-sm font-normal font-['Source_Sans_3'] leading-5">
                        video consultations
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          SECTION 2 — WHY JOIN (feature cards)
      ════════════════════════════════════════════════ */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">

          {/* Heading block */}
          <div className="flex flex-col gap-1 max-w-2xl">
            <span className="text-[#020DA8] text-xs font-semibold font-['Source_Sans_3'] uppercase leading-4 tracking-widest">
              Why join
            </span>
            <h2 className="text-sky-950 text-3xl sm:text-4xl font-bold font-['Lora'] leading-tight pt-3">
              Everything you need to be found and chosen
            </h2>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_JOIN.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="p-7 bg-white rounded-2xl border border-slate-200 shadow-[0px_4px_16px_-4px_rgba(16,42,67,0.08),0px_1px_2px_0px_rgba(16,42,67,0.04)] flex flex-col gap-3 hover:shadow-md transition-shadow duration-200"
              >
                {/* Icon tile */}
                <div className="size-12 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0">
                  {icon}
                </div>
                {/* Title */}
                <h3 className="text-sky-950 text-xl font-semibold font-['Lora'] leading-7 pt-2">
                  {title}
                </h3>
                {/* Description */}
                <p className="text-slate-800/80 text-base font-normal font-['Source_Sans_3'] leading-6">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          SECTION 3 — CTA "Live in three steps"
      ════════════════════════════════════════════════ */}
      <section className="bg-white pb-16 sm:pb-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="relative w-full rounded-2xl overflow-hidden bg-[#151418]"
            style={{
              backgroundImage: `url('/For solicitorsCTA.png')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* blue soft-light overlay */}
            <div className="absolute inset-0 bg-[#020DA8]/60 mix-blend-soft-light" />
            {/* dark overlay for legibility */}
            <div className="absolute inset-0 bg-[#0B1B30]/50" />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center gap-10 px-6 sm:px-12 py-16 sm:py-20 text-center">

              {/* Heading */}
              <div className="flex flex-col items-center gap-2.5">
                <span className="text-violet-200 text-xs font-bold font-['Source_Sans_3'] uppercase leading-4 tracking-widest">
                  Getting started
                </span>
                <h2 className="text-white text-3xl sm:text-4xl font-semibold font-['Lora'] leading-tight pt-2.5">
                  Live in three steps
                </h2>
              </div>

              {/* Steps */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-3xl">
                {STEPS.map(({ num, icon, title, desc }) => (
                  <div key={num} className="flex flex-col items-center gap-3">
                    {/* Icon circle */}
                    <div className="size-16 bg-white/30 rounded-2xl outline outline-[0.86px] outline-white/60 backdrop-blur-sm flex items-center justify-center">
                      {icon}
                    </div>
                    {/* Step label */}
                    <span className="text-white text-xs font-bold font-['Source_Sans_3'] leading-4 tracking-wider pt-3.5">
                      {num}
                    </span>
                    {/* Step title */}
                    <span className="text-white text-xl font-semibold font-['Lora'] leading-6">
                      {title}
                    </span>
                    {/* Step desc */}
                    <p className="text-white text-sm font-normal font-['Source_Sans_3'] leading-5 max-w-[200px]">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA button */}
              <Link
                to="/solicitor/register"
                className="inline-flex items-center gap-2 h-11 px-6 bg-white rounded-md shadow-sm text-black text-sm font-semibold font-['Source_Sans_3'] leading-5 hover:bg-slate-100 transition-colors"
              >
                Join LegalMate
                <ArrowRight className="w-4 h-4" />
              </Link>

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ForSolicitorsPage;
