import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useScrollToTop } from '../../hooks/useScrollToTop';

export interface AuthSplitLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  userType?: 'client' | 'solicitor';
  heroBadge?: string;
  heroHeading?: string;
  heroDescription?: string;
}

export const AuthSplitLayout: React.FC<AuthSplitLayoutProps> = ({
  title,
  subtitle,
  children,
  userType = 'client',
  heroBadge = 'Official SRA Verification',
  heroHeading = 'Connecting trusted UK solicitors with clients seeking legal clarity.',
  heroDescription = 'Compare verified fees, book consultations, and manage legal enquiries through a transparent platform.',
}) => {
  useScrollToTop();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      {/* Left Form Panel */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-10 lg:p-16 max-w-2xl mx-auto w-full">
        <div>
          {/* Logo & Top Bar */}
          <div className="flex items-center justify-between mb-8">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-700 flex items-center justify-center text-white shadow-sm">
                <Scale className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 font-serif">
                Legal<span className="text-brand-700">Mate</span>
              </span>
            </Link>

            <Link
              to="/"
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
            >
              ← Back to Home
            </Link>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 font-serif tracking-tight">
              {title}
            </h1>
            {subtitle && <p className="mt-2 text-sm text-slate-600 leading-relaxed">{subtitle}</p>}
          </div>

          {/* Form Content */}
          <div>{children}</div>
        </div>

        {/* Footer links */}
        <div className="pt-10 mt-8 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} LegalMate UK</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-slate-600">
              Privacy
            </Link>
            <Link to="/terms-conditions" className="hover:text-slate-600">
              Terms
            </Link>
            <Link to="/for-solicitors" className="hover:text-slate-600">
              Solicitor Info
            </Link>
          </div>
        </div>
      </div>

      {/* Right Hero Split Panel (Dark Navy with Legal Aesthetic) */}
      <div className="hidden lg:flex lg:flex-1 relative bg-brand-900 text-white p-12 lg:p-16 flex-col justify-between overflow-hidden">
        {/* Subtle patterned overlay / gradient */}
        <div className="absolute inset-0 bg-radial-at-tr from-brand-800/80 via-brand-900 to-[#040924] opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:20px_20px] opacity-40" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-800/80 border border-brand-700/60 text-xs font-semibold text-brand-100 mb-8 backdrop-blur-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{heroBadge}</span>
          </div>

          <h2 className="text-3xl xl:text-4xl font-bold font-serif leading-tight tracking-tight max-w-lg">
            {heroHeading}
          </h2>

          <p className="mt-4 text-slate-300 text-sm xl:text-base leading-relaxed max-w-md">
            {heroDescription}
          </p>

          <div className="mt-8 space-y-3.5 text-sm text-slate-200">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Full SRA regulation verification on every listing</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Direct client enquiries with zero middleman fee markups</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Verified Google Reviews synchronization & transparent fees</span>
            </div>
          </div>
        </div>

        {/* Bottom Trust Quote */}
        <div className="relative z-10 pt-10 border-t border-brand-800/70">
          <p className="italic text-xs text-slate-300 font-serif">
            "LegalMate has brought complete transparency to our legal pricing, enabling clients to reach us with complete confidence."
          </p>
          <div className="mt-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-700 flex items-center justify-center font-bold text-xs">
              HC
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Harriet Clarke</p>
              <p className="text-[11px] text-slate-400">Partner, Clarke & Co Solicitors (London)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
