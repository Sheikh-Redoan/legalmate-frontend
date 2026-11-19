import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Award, ArrowRight } from 'lucide-react';
import { HeroSearch } from '../components/HeroSearch';
import { ExploreTopicsSection } from '../components/ExploreTopicsSection';
import { FeaturedSolicitors } from '../components/FeaturedSolicitors';
import { SolicitorCtaBanner } from '../components/SolicitorCtaBanner';
import { SEOHead } from '../../../components/seo/SEOHead';
import { Button } from '../../../components/ui/Button';

export const HomePage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Find & Compare SRA-Regulated UK Solicitors"
        description="Search independently verified UK solicitors with upfront transparent pricing, fixed fee packages, and verified Google reviews. SRA regulated."
        canonicalUrl="https://legalmate.co.uk"
        schemaJsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'LegalMate UK',
          url: 'https://legalmate.co.uk',
          potentialAction: {
            '@type': 'SearchAction',
            target: 'https://legalmate.co.uk/solicitors?q={search_term_string}',
            'query-input': 'required name=search_term_string',
          },
        }}
      />

      {/* Hero Section with Bannerbg.png and ambient glow */}
      <section className="relative overflow-hidden bg-stone-950 text-white min-h-[720px] lg:min-h-[770px] flex flex-col justify-between pt-6 pb-12 lg:pb-16 px-4 sm:px-6 lg:px-10">
        {/* Full-width High-Res Bannerbg */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-90"
          style={{ backgroundImage: `url('/images/Bannerbg.png')` }}
        />

        {/* Ambient atmospheric lighting and glows */}
        <div className="absolute w-[800px] h-[500px] -top-32 left-1/4 bg-[#020DA8]/35 rounded-full blur-[140px] pointer-events-none animate-pulse-aura" />
        <div className="absolute w-[600px] h-[400px] bottom-10 right-10 bg-[#020DA8]/25 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/40 via-transparent to-stone-950/80 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col justify-between h-full gap-8 lg:gap-12 my-auto">
          {/* Main Top Two-Column Content: Left copy & Right card */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 pt-4 lg:pt-8">
            {/* Left Content Column */}
            <div className="w-full lg:max-w-[640px] flex flex-col items-start text-left gap-4 lg:gap-5">
              {/* Trust Badge Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 backdrop-blur-md shadow-sm transition-all hover:bg-white/20">
                <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-white stroke-[3]" />
                </div>
                <span className="text-white text-xs sm:text-sm font-normal font-['Source_Sans_3',sans-serif] tracking-normal">
                  SRA Regulated Solicitors · Google Reviews Verified
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-white text-4xl sm:text-5xl lg:text-[56px] font-semibold font-['Lora',serif] leading-[1.12] tracking-tight">
                The Smarter Way to Find <br className="hidden sm:inline" />
                a Solicitor
              </h1>

              {/* Subtitle */}
              <p className="text-white/85 text-lg sm:text-xl font-normal font-['Source_Sans_3',sans-serif] leading-relaxed max-w-xl">
                Trusted reputation, clear price comparison and real Google reviews, all in one place, with SRA-regulated solicitors.
              </p>
            </div>

            {/* Right Card Column */}
            <div className="w-full lg:w-auto flex justify-center lg:justify-end">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600/30 to-indigo-500/20 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity" />
                <img
                  src="/images/banner Side image.png"
                  alt="LegalMate solicitor discovery and transparent pricing comparison"
                  className="relative w-full max-w-[500px] lg:max-w-[540px] rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] animate-float-slow select-none transition-transform duration-300"
                  loading="eager"
                />
              </div>
            </div>
          </div>

          {/* Bottom Floating Search Box */}
          <div className="w-full max-w-5xl mx-auto pt-2">
            <HeroSearch />
          </div>
        </div>
      </section>

      {/* Explore Section (Directly under the Hero Component) */}
      <ExploreTopicsSection />

      {/* Featured Solicitors Section */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-10 border-b border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col items-start text-left">
              <span className="text-[#020DA8] text-xs font-semibold font-['Source_Sans_3',sans-serif] uppercase tracking-widest leading-4">
                Featured solicitors
              </span>
              <h2 className="text-[#102A43] text-3xl sm:text-4xl lg:text-[40px] font-bold font-['Lora',serif] leading-tight pt-3">
                Recently updated profiles
              </h2>
              <p className="text-slate-500 text-base sm:text-lg font-normal font-['Source_Sans_3',sans-serif] leading-relaxed pt-2.5">
                A selection of listings across popular practice areas.
              </p>
            </div>

            <Link
              to="/solicitors"
              className="h-11 px-4 bg-white hover:bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 shadow-sm flex items-center justify-center gap-2 text-[#102A43] text-base font-semibold font-['Source_Sans_3',sans-serif] transition-all self-start md:self-auto cursor-pointer"
            >
              <span>Meet all solicitors</span>
              <ArrowRight className="w-4 h-4 text-[#102A43]" />
            </Link>
          </div>

          {/* 4 Featured Solicitor Cards Grid */}
          <FeaturedSolicitors />
        </div>
      </section>

      {/* Solicitor Acquisition CTA Banner */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <SolicitorCtaBanner />
      </section>
    </>
  );
};

export default HomePage;
