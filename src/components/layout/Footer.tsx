import React from 'react';
import { Link } from 'react-router-dom';
import { useHomepageData } from '../../features/public/hooks/useHomepageData';

export const Footer: React.FC = () => {
  const { data } = useHomepageData();
  const footerData = data?.footer;

  return (
    <footer className="w-full bg-[#03080C] text-slate-400 flex flex-col items-center">
      <div className="w-full max-w-[1280px] px-6 sm:px-8 pt-14 pb-8 flex flex-col justify-start items-start">
        {/* Top Section: 5 Columns */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10 pb-12">
          {/* Column 1: Brand Info */}
          <div className="flex flex-col items-start max-w-xs">
            <Link to="/" className="text-white text-lg font-bold font-['Source_Sans_3',sans-serif] leading-7 tracking-tight hover:opacity-90 transition-opacity">
              LegalMate
            </Link>
            <p className="text-slate-400 text-sm font-normal font-['Source_Sans_3',sans-serif] leading-6 pt-3">
              Legal Mate helps people across the UK find, compare and contact solicitors by expertise, fees, location and client reviews.
            </p>
            {(footerData?.address || footerData?.support_email || footerData?.support_phone) && (
              <div className="pt-3 space-y-1 text-xs text-slate-400 font-['Source_Sans_3',sans-serif]">
                {footerData.address && <p>{footerData.address}</p>}
                {footerData.support_email && (
                  <p>
                    <a
                      href={`mailto:${footerData.support_email}`}
                      className="hover:text-white transition-colors"
                    >
                      {footerData.support_email}
                    </a>
                  </p>
                )}
                {footerData.support_phone && (
                  <p>
                    <a
                      href={`tel:${footerData.support_phone.replace(/\s+/g, '')}`}
                      className="hover:text-white transition-colors"
                    >
                      {footerData.support_phone}
                    </a>
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Column 2: For clients */}
          <div className="flex flex-col items-start">
            <h4 className="text-white text-sm font-semibold font-['Source_Sans_3',sans-serif] leading-5 mb-3">
              For clients
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/solicitors"
                  className="text-slate-400 hover:text-white text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5 transition-colors"
                >
                  Find a Solicitor
                </Link>
              </li>
              <li>
                <Link
                  to="/practice-areas"
                  className="text-slate-400 hover:text-white text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5 transition-colors"
                >
                  Practice Areas
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: For solicitors */}
          <div className="flex flex-col items-start">
            <h4 className="text-white text-sm font-semibold font-['Source_Sans_3',sans-serif] leading-5 mb-3">
              For solicitors
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/solicitor/register"
                  className="text-slate-400 hover:text-white text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5 transition-colors"
                >
                  Join Legal Mate
                </Link>
              </li>
              <li>
                <Link
                  to="/solicitor/login"
                  className="text-slate-400 hover:text-white text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5 transition-colors"
                >
                  Solicitor Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal Mate */}
          <div className="flex flex-col items-start">
            <h4 className="text-white text-sm font-semibold font-['Source_Sans_3',sans-serif] leading-5 mb-3">
              Legal Mate
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/about"
                  className="text-slate-400 hover:text-white text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5 transition-colors"
                >
                  About Legal Mate
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-slate-400 hover:text-white text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5 transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/accessibility"
                  className="text-slate-400 hover:text-white text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5 transition-colors"
                >
                  Accessibility
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Policies */}
          <div className="flex flex-col items-start">
            <h4 className="text-white text-sm font-semibold font-['Source_Sans_3',sans-serif] leading-5 mb-3">
              Policies
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-slate-400 hover:text-white text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-conditions"
                  className="text-slate-400 hover:text-white text-sm font-normal font-['Source_Sans_3',sans-serif] leading-5 transition-colors"
                >
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Disclaimer */}
        <div className="w-full pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <p className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif] leading-4">
            {footerData?.copyright_text ?? '© 2026 Legal Mate. All rights reserved.'}
          </p>
          <p className="text-slate-500 text-xs font-normal font-['Source_Sans_3',sans-serif] leading-4">
            {footerData?.disclaimer ??
              'Legal Mate is a comparison and discovery service and does not provide legal advice.'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
