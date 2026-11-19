import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSolicitorDetail } from '../hooks/useSolicitorDetail';
import { ProfileHeader } from '../components/Profile/ProfileHeader';
import { OverviewSection } from '../components/Profile/OverviewSection';
import { ServicesSpecialisms } from '../components/Profile/ServicesSpecialisms';
import { FeesPricingTable } from '../components/Profile/FeesPricingTable';
import { LocationMapCard } from '../components/Profile/LocationMapCard';
import { GoogleReviewsList } from '../components/Profile/GoogleReviewsList';
import { EnquirySidebarForm } from '../../enquiries/components/EnquirySidebarForm';
import { SEOHead } from '../../../components/seo/SEOHead';
import { Skeleton } from '../../../components/ui/Skeleton';
import { Button } from '../../../components/ui/Button';

export const SolicitorDetailPage: React.FC = () => {
  const { id: slug } = useParams<{ id: string }>();
  const { data: solicitor, isLoading, isError } = useSolicitorDetail(slug || '');

  if (isLoading) {
    return (
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-6">
        <Skeleton className="w-64 h-5" />
        <div className="flex gap-6 items-center">
          <Skeleton variant="circular" className="w-28 h-28 shrink-0" />
          <div className="flex-1 space-y-3">
            <Skeleton className="w-72 h-10" />
            <Skeleton className="w-48 h-6" />
            <Skeleton className="w-96 h-5" />
          </div>
        </div>
        <div className="flex gap-6">
          <div className="flex-1 space-y-6">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="w-full h-48 rounded-xl" />
            ))}
          </div>
          <Skeleton className="w-80 shrink-0 h-[600px] rounded-xl" />
        </div>
      </div>
    );
  }

  if (isError || !solicitor) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold font-['Lora',serif] text-slate-900">
          Solicitor Profile Not Found
        </h2>
        <p className="text-sm text-slate-600 mt-2 mb-6 font-['Source_Sans_3',sans-serif]">
          The requested legal practitioner listing may have been moved or updated.
        </p>
        <Link to="/solicitors">
          <Button variant="primary">Return to Solicitor Directory</Button>
        </Link>
      </div>
    );
  }

  // Schema.org Attorney JSON-LD
  const schemaJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Attorney',
    name: solicitor.name,
    legalName: solicitor.firmName,
    telephone: solicitor.phone,
    email: solicitor.email,
    url: `https://legalmate.co.uk/solicitors/${solicitor.slug}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: solicitor.location.addressLine1,
      addressLocality: solicitor.location.city,
      postalCode: solicitor.location.postcode,
      addressCountry: 'GB',
    },
    aggregateRating: solicitor.rating
      ? {
          '@type': 'AggregateRating',
          ratingValue: solicitor.rating,
          reviewCount: solicitor.reviewCount,
        }
      : undefined,
  };

  return (
    <>
      <SEOHead
        title={`${solicitor.name} – ${solicitor.firmName}`}
        description={`${solicitor.name} (${solicitor.firmName}) – SRA regulated solicitor. Practice areas: ${solicitor.practiceAreas.join(', ')}. View fees, reviews and contact details.`}
        canonicalUrl={`https://legalmate.co.uk/solicitors/${solicitor.slug}`}
        ogType="profile"
        schemaJsonLd={schemaJsonLd}
      />

      <div className="w-full bg-white min-h-screen">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 flex flex-col gap-6">

          {/* ── Breadcrumbs ───────────────────────────────────────────── */}
          <div className="flex items-center gap-1.5 text-xs font-['Source_Sans_3',sans-serif]">
            <Link to="/" className="text-gray-500 font-semibold hover:text-[#020DA8] transition-colors">
              Home
            </Link>
            <span className="text-gray-500 font-['Plus_Jakarta_Sans',sans-serif]">/</span>
            <Link to="/solicitors" className="text-gray-500 font-semibold hover:text-[#020DA8] transition-colors">
              Find a solicitor
            </Link>
            <span className="text-gray-500 font-['Plus_Jakarta_Sans',sans-serif]">/</span>
            <span className="text-black font-semibold">{solicitor.name}</span>
          </div>

          {/* ── Profile Header (Avatar + Name + Meta + Action Buttons) ── */}
          <ProfileHeader solicitor={solicitor} />

          {/* ── Main Two-Column Grid ──────────────────────────────────── */}
          <div className="w-full flex flex-col lg:flex-row items-start gap-6">

            {/* Left Column: Content Sections */}
            <div className="flex-1 min-w-0 flex flex-col gap-6">
              <OverviewSection solicitor={solicitor} />
              <ServicesSpecialisms solicitor={solicitor} />
              <FeesPricingTable solicitor={solicitor} />
              <LocationMapCard solicitor={solicitor} />
              <GoogleReviewsList solicitor={solicitor} />
            </div>

            {/* Right Column: Sticky Enquiry Sidebar */}
            <div className="w-full lg:w-[400px] xl:w-[420px] shrink-0 lg:sticky lg:top-24">
              <EnquirySidebarForm solicitor={solicitor} />
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default SolicitorDetailPage;
