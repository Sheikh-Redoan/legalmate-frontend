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
  ArrowRight,
} from 'lucide-react';

export interface TopicItem {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  practiceParam: string;
}

const TOPICS_DATA: TopicItem[] = [
  {
    id: 'family-law',
    name: 'Family Law',
    description: 'Divorce, separation, child arrangements and financial settlements.',
    icon: <Users className="w-5 h-5 text-[#020DA8] group-hover:text-white transition-colors duration-200" />,
    practiceParam: 'Family Law & Divorce',
  },
  {
    id: 'property-conveyancing',
    name: 'Property & Conveyancing',
    description: 'Buying, selling, remortgaging and transferring property.',
    icon: <Home className="w-5 h-5 text-[#020DA8] group-hover:text-white transition-colors duration-200" />,
    practiceParam: 'Conveyancing & Property',
  },
  {
    id: 'employment-law',
    name: 'Employment Law',
    description: 'Unfair dismissal, settlement agreements and workplace disputes.',
    icon: <Briefcase className="w-5 h-5 text-[#020DA8] group-hover:text-white transition-colors duration-200" />,
    practiceParam: 'Employment Law',
  },
  {
    id: 'personal-injury',
    name: 'Personal Injury',
    description: 'Road traffic, workplace and public liability injury claims.',
    icon: <HeartPulse className="w-5 h-5 text-[#020DA8] group-hover:text-white transition-colors duration-200" />,
    practiceParam: 'Personal Injury',
  },
  {
    id: 'wills-probate',
    name: 'Wills, Trusts & Probate',
    description: 'Writing a will, lasting power of attorney and estate administration.',
    icon: <FileText className="w-5 h-5 text-[#020DA8] group-hover:text-white transition-colors duration-200" />,
    practiceParam: 'Wills, Probate & Trusts',
  },
  {
    id: 'immigration-visas',
    name: 'Immigration & Visas',
    description: 'Innovator Founder, Skilled Worker, family and settlement visas.',
    icon: <Globe className="w-5 h-5 text-[#020DA8] group-hover:text-white transition-colors duration-200" />,
    practiceParam: 'Immigration Law',
  },
  {
    id: 'criminal-defence',
    name: 'Criminal Defence',
    description: 'Police station advice, motoring offences and court representation.',
    icon: <Gavel className="w-5 h-5 text-[#020DA8] group-hover:text-white transition-colors duration-200" />,
    practiceParam: 'Criminal Defence',
  },
  {
    id: 'commercial-law',
    name: 'Commercial Law',
    description: 'Contracts, company formation, shareholder and business disputes.',
    icon: <Building2 className="w-5 h-5 text-[#020DA8] group-hover:text-white transition-colors duration-200" />,
    practiceParam: 'Commercial & Corporate',
  },
];

export const ExploreTopicsSection: React.FC = () => {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-10 border-b border-slate-100">
      <div className="max-w-7xl mx-auto flex flex-col gap-10 lg:gap-12">
        {/* Header Block: Title & Action Button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col items-start text-left">
            <span className="text-[#020DA8] text-xs font-semibold font-['Source_Sans_3',sans-serif] uppercase tracking-widest leading-4">
              Practice areas
            </span>
            <h2 className="text-[#102A43] text-3xl sm:text-4xl lg:text-[40px] font-bold font-['Lora',serif] leading-tight pt-3">
              Explore legal help by topic
            </h2>
            <p className="text-slate-500 text-base sm:text-lg font-normal font-['Source_Sans_3',sans-serif] leading-relaxed pt-2.5">
              Plain-English guides to common legal needs, with solicitors who list each service.
            </p>
          </div>

          <Link
            to="/practice-areas"
            className="h-11 px-4 bg-white hover:bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 shadow-sm flex items-center justify-center gap-2 text-[#102A43] text-base font-semibold font-['Source_Sans_3',sans-serif] transition-all self-start md:self-auto cursor-pointer"
          >
            <span>All practice areas</span>
            <ArrowRight className="w-4 h-4 text-[#102A43]" />
          </Link>
        </div>

        {/* 8-Card Grid Layout (4 columns on lg, 2 on sm, 1 on xs) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOPICS_DATA.map((topic) => (
            <Link
              key={topic.id}
              to={`/solicitors?practice=${encodeURIComponent(topic.practiceParam)}`}
              className="bg-white rounded-xl border border-slate-200/90 p-6 flex flex-col justify-between hover:border-[#020DA8]/40 hover:shadow-[0_12px_24px_rgba(2,13,168,0.06)] hover:-translate-y-1 transition-all duration-200 group cursor-pointer min-h-[256px]"
            >
              <div>
                {/* Icon Container */}
                <div className="w-11 h-11 bg-[#EFF0FF] group-hover:bg-[#020DA8] rounded-lg flex items-center justify-center transition-colors duration-200 shrink-0">
                  {topic.icon}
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
      </div>
    </section>
  );
};
