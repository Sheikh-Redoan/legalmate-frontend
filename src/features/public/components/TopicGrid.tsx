import React from 'react';
import { Link } from 'react-router-dom';
import {
  HeartHandshake,
  Home,
  Scroll,
  Briefcase,
  Activity,
  Scale,
  Globe,
  Building2,
  Gavel,
  Key,
  ArrowRight,
} from 'lucide-react';
import { MOCK_PRACTICE_AREAS } from '../services/publicApi';

const iconMap: Record<string, React.ReactNode> = {
  HeartHandshake: <HeartHandshake className="w-6 h-6" />,
  Home: <Home className="w-6 h-6" />,
  Scroll: <Scroll className="w-6 h-6" />,
  Briefcase: <Briefcase className="w-6 h-6" />,
  Activity: <Activity className="w-6 h-6" />,
  Scale: <Scale className="w-6 h-6" />,
  Globe: <Globe className="w-6 h-6" />,
  Building2: <Building2 className="w-6 h-6" />,
  Gavel: <Gavel className="w-6 h-6" />,
  Key: <Key className="w-6 h-6" />,
};

export const TopicGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {MOCK_PRACTICE_AREAS.slice(0, 8).map((area) => (
        <Link
          key={area.id}
          to={`/find-solicitor?practice=${encodeURIComponent(area.name)}`}
          className="group bg-white rounded-2xl border border-slate-200/90 p-5 shadow-card hover:shadow-md hover:border-brand-500/50 transition-all flex flex-col justify-between"
        >
          <div>
            <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center mb-4 group-hover:bg-brand-700 group-hover:text-white transition-colors">
              {iconMap[area.iconName] || <Scale className="w-6 h-6" />}
            </div>

            <h3 className="font-bold text-base text-slate-900 group-hover:text-brand-700 transition-colors font-serif">
              {area.name}
            </h3>

            <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
              {area.description}
            </p>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-brand-700">
            <span>Find Specialists</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      ))}
    </div>
  );
};
