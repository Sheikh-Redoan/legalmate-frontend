import React from 'react';
import { SEOHead } from '../../../components/seo/SEOHead';
import { Breadcrumbs } from '../../../components/layout/Breadcrumbs';

export interface StaticPageProps {
  type: 'privacy' | 'terms' | 'accessibility';
}

export const StaticPage: React.FC<StaticPageProps> = ({ type }) => {
  const content = {
    privacy: {
      title: 'Privacy Policy & Data Protection',
      subtitle: 'How LegalMate collects, protects, and handles personal legal enquiry data in compliance with UK GDPR and Data Protection Act 2018.',
      canonical: 'https://legalmate.co.uk/privacy-policy',
      sections: [
        {
          heading: '1. Introduction & Data Controller',
          text: 'LegalMate UK Ltd ("we", "our", or "us") is committed to protecting the privacy and confidentiality of individuals using our directory and platform. This Privacy Notice explains how we collect and process your personal information when you browse our website or submit legal enquiries to SRA-regulated solicitors.',
        },
        {
          heading: '2. Information We Collect',
          text: 'When you submit an enquiry, we collect your name, email address, telephone number, geographic postcode, and a summary of your legal matter. If you are a solicitor setting up a listing, we collect your full name, Solicitors Regulation Authority (SRA) roll number, firm contact details, and professional billing rates.',
        },
        {
          heading: '3. Legal Privilege & Transmission',
          text: 'We transmit your enquiry details directly to your chosen solicitor. We do not sell your personal data to marketing third parties or claim commission on legal representation fees.',
        },
        {
          heading: '4. Your UK GDPR Rights',
          text: 'Under the UK General Data Protection Regulation, you have the right to request access, rectification, erasure, or restriction of processing of your personal data. Contact privacy@legalmate.co.uk for any data subject requests.',
        },
      ],
    },
    terms: {
      title: 'Terms & Conditions of Service',
      subtitle: 'The agreement governing your use of the LegalMate platform, directory, and matching services.',
      canonical: 'https://legalmate.co.uk/terms-conditions',
      sections: [
        {
          heading: '1. Nature of the Service',
          text: 'LegalMate operates solely as an independent directory and technology matching platform. LegalMate is not a law firm, does not provide legal advice, does not practice law, and does not establish a solicitor-client relationship through this website.',
        },
        {
          heading: '2. SRA Regulatory Verification',
          text: 'While LegalMate checks that listed solicitors hold current authorization with the Solicitors Regulation Authority (SRA) of England and Wales at the time of profile publication, users are strongly advised to independently verify regulatory status on the official SRA Solicitors Register.',
        },
        {
          heading: '3. Fee Quotes & Client Care Letters',
          text: 'Fees, pricing tables, and fixed fee packages displayed on LegalMate profiles are published by solicitors for illustrative purposes. Binding legal fees and disbursements are established solely in the formal Client Care Letter issued by the instructed law firm.',
        },
        {
          heading: '4. Limitation of Liability',
          text: 'To the fullest extent permitted by English law, LegalMate accepts no liability for the outcome of legal matters, legal advice given by listed practitioners, or disputes between clients and instructed solicitors.',
        },
      ],
    },
    accessibility: {
      title: 'Accessibility Statement',
      subtitle: 'Our ongoing commitment to ensuring digital access for all users, conforming to WCAG 2.1 Level AA guidelines.',
      canonical: 'https://legalmate.co.uk/accessibility',
      sections: [
        {
          heading: '1. Accessibility Commitment',
          text: 'LegalMate is committed to providing a website that is accessible to the widest possible audience, regardless of ability or technology. We aim to conform to Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA.',
        },
        {
          heading: '2. Key Accessibility Features',
          text: 'Our platform incorporates semantic HTML5 landmarks, clear typography with generous contrast ratios, complete keyboard navigability across search filters and interactive modals, and screen-reader compatible ARIA descriptions.',
        },
        {
          heading: '3. Feedback & Contact',
          text: 'If you encounter any accessibility barriers while using LegalMate, please contact our accessibility officer at accessibility@legalmate.co.uk.',
        },
      ],
    },
  }[type];

  return (
    <>
      <SEOHead
        title={content.title}
        description={content.subtitle}
        canonicalUrl={content.canonical}
      />

      <div className="bg-white border-b border-slate-200/80 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: content.title }]} />
          <h1 className="text-3xl font-bold font-serif text-slate-900 mt-2">
            {content.title}
          </h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            {content.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-card space-y-8">
          {content.sections.map((sec, idx) => (
            <div key={idx} className="space-y-2">
              <h2 className="text-lg font-bold font-serif text-slate-900">
                {sec.heading}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                {sec.text}
              </p>
            </div>
          ))}

          <div className="pt-6 border-t border-slate-100 text-xs text-slate-400">
            Last updated: November 2026 • LegalMate UK Ltd
          </div>
        </div>
      </div>
    </>
  );
};

export default StaticPage;
