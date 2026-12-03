import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HomepageSolicitorBanner } from '../../../types/homepage.types';

interface SolicitorCtaBannerProps {
  banner?: HomepageSolicitorBanner;
}

export const SolicitorCtaBanner: React.FC<SolicitorCtaBannerProps> = ({ banner }) => {
  const badge = banner?.badge ?? 'DO GOOD WORK. REACH THE RIGHT PEOPLE.';
  const headline = banner?.headline ?? "Great at law? Let's make you easier to find.";
  const subtext =
    banner?.subtext ??
    'Join a community of solicitors making trusted advice more accessible.';
  const ctaText = banner?.cta_text ?? 'Join Legal Mate';
  const ctaLink = banner?.cta_link ?? '/solicitor/register';
  const imageUrl = banner?.image_url || '/cta-banner.png';

  return (
    <div className="w-full relative overflow-hidden rounded-2xl sm:rounded-3xl min-h-[460px] md:h-[562px] flex flex-col justify-center items-center px-6 sm:px-12 md:px-20 lg:px-32 py-16 text-center shadow-2xl group bg-stone-950">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
        style={{ backgroundImage: `url('${imageUrl}')` }}
      />
      <div className="absolute inset-0 bg-stone-950/55 pointer-events-none" />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-[770px] w-full flex flex-col items-center gap-8 md:gap-10">
        <div className="flex flex-col items-center gap-3">
          {/* Eyebrow */}
          <span className="text-white text-xs font-extrabold font-['Plus_Jakarta_Sans',sans-serif] uppercase tracking-widest leading-4 text-center select-none">
            {badge}
          </span>

          {/* Main Title */}
          <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold font-['Lora',serif] leading-tight text-center">
            {headline}
          </h2>

          {/* Subtitle */}
          <p className="text-white/90 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans',sans-serif] leading-6 text-center max-w-xl pt-1">
            {subtext}
          </p>
        </div>

        {/* CTA Button */}
        <Link
          to={ctaLink}
          className="h-12 min-h-11 px-6 py-3 bg-[#020DA8] hover:bg-blue-700 active:scale-95 text-white text-sm sm:text-base font-semibold font-['Plus_Jakarta_Sans',sans-serif] rounded-xl inline-flex justify-center items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
        >
          <span>{ctaText}</span>
          <ArrowRight className="w-4 h-4 text-white" />
        </Link>
      </div>
    </div>
  );
};

export default SolicitorCtaBanner;
