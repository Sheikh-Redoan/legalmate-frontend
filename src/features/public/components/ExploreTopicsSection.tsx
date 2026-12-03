import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Home,
  Briefcase,
  HeartPulse,
  FileText,
  Globe,
  Gavel,
  Building2,
  Scale,
  ArrowRight,
} from 'lucide-react';
import { HomepagePracticeSection } from '../../../types/homepage.types';
import { Skeleton } from '../../../components/ui/Skeleton';

interface ExploreTopicsSectionProps {
  section?: HomepagePracticeSection;
  isLoading?: boolean;
}

const getTopicIcon = (slug: string) => {
  const iconClass =
    'w-5 h-5 text-[#020DA8] group-hover:text-white transition-colors duration-200';
  switch (slug) {
    case 'family-law':
    case 'family-law-divorce':
      return <Users className={iconClass} />;
    case 'property-conveyancing':
    case 'conveyancing-property':
      return <Home className={iconClass} />;
    case 'employment-law':
      return <Briefcase className={iconClass} />;
    case 'personal-injury':
      return <HeartPulse className={iconClass} />;
    case 'wills-probate':
    case 'wills-probate-trusts':
      return <FileText className={iconClass} />;
    case 'immigration-visas':
    case 'immigration-law':
      return <Globe className={iconClass} />;
    case 'criminal-defence':
      return <Gavel className={iconClass} />;
    case 'commercial-litigation':
    case 'commercial-corporate':
      return <Building2 className={iconClass} />;
    default:
      return <Scale className={iconClass} />;
  }
};

export const ExploreTopicsSection: React.FC<ExploreTopicsSectionProps> = ({
  section,
  isLoading = false,
}) => {
  const badge = section?.badge ?? 'Practice areas';
  const title = section?.title ?? 'Explore legal help by topic';
  const subtext =
    section?.subtext ??
    'Plain-English guides to common legal needs, with solicitors who list each service.';
  const ctaText = section?.cta_text ?? 'All practice areas';
  const practiceAreas = section?.practice_areas ?? [];

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-10 border-b border-slate-100">
      <div className="max-w-7xl mx-auto flex flex-col gap-10 lg:gap-12">
        {/* Header Block: Title & Action Button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col items-start text-left">
            <span className="text-[#020DA8] text-xs font-semibold font-['Source_Sans_3',sans-serif] uppercase tracking-widest leading-4">
              {badge}
            </span>
            <h2 className="text-[#102A43] text-3xl sm:text-4xl lg:text-[40px] font-bold font-['Lora',serif] leading-tight pt-3">
              {title}
            </h2>
            <p className="text-slate-500 text-base sm:text-lg font-normal font-['Source_Sans_3',sans-serif] leading-relaxed pt-2.5">
              {subtext}
            </p>
          </div>

          <Link
            to="/practice-areas"
            className="h-11 px-4 bg-white hover:bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 shadow-sm flex items-center justify-center gap-2 text-[#102A43] text-base font-semibold font-['Source_Sans_3',sans-serif] transition-all self-start md:self-auto cursor-pointer"
          >
            <span>{ctaText}</span>
            <ArrowRight className="w-4 h-4 text-[#102A43]" />
          </Link>
        </div>

        {/* 8-Card Grid Layout (4 columns on lg, 2 on sm, 1 on xs) */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200/90 p-6 flex flex-col justify-between min-h-[256px]"
              >
                <div>
                  <Skeleton className="w-11 h-11 rounded-lg" />
                  <Skeleton className="h-6 w-3/4 mt-5" />
                  <Skeleton className="h-4 w-full mt-3" />
                  <Skeleton className="h-4 w-5/6 mt-1.5" />
                </div>
                <Skeleton className="h-4 w-28 mt-5" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {practiceAreas.map((topic) => (
              <Link
                key={topic.id}
                to={`/solicitors?practice_areas=${encodeURIComponent(topic.slug)}`}
                className="bg-white rounded-xl border border-slate-200/90 p-6 flex flex-col justify-between hover:border-[#020DA8]/40 hover:shadow-[0_12px_24px_rgba(2,13,168,0.06)] hover:-translate-y-1 transition-all duration-200 group cursor-pointer min-h-[256px]"
              >
                <div>
                  {/* Icon or Image Container */}
                  <div className="w-11 h-11 bg-[#EFF0FF] group-hover:bg-[#020DA8] rounded-lg flex items-center justify-center transition-colors duration-200 shrink-0 overflow-hidden">
                    {topic.image ? (
                      <img
                        src={topic.image}
                        alt={topic.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      getTopicIcon(topic.slug)
                    )}
                  </div>

                  {/* Topic Title */}
                  <h3 className="text-[#102A43] group-hover:text-[#020DA8] text-base sm:text-lg font-semibold font-['Lora',serif] leading-snug pt-5 transition-colors">
                    {topic.name}
                  </h3>

                  {/* Topic Description */}
                  <p className="text-slate-500 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-relaxed pt-2">
                    {topic.description}
                  </p>
                </div>

                {/* Action Link */}
                <div className="pt-5 flex items-center gap-1.5 text-[#020DA8] text-sm font-semibold font-['Source_Sans_3',sans-serif]">
                  <span>Find solicitors</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
