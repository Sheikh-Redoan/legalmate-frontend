import React, { useState } from 'react';
import { SEOHead } from '@/components/seo/SEOHead';
import { SpecialismTagPicker } from '../../onboarding/components/SpecialismTagPicker';
import { PortalStickyFooter } from '../../layout/PortalStickyFooter';
import { ChangesReviewedNotice } from '../../layout/ChangesReviewedNotice';
import { useNavigate } from 'react-router-dom';

const PRACTICE_AREAS = [
  'Family Law & Divorce', 'Conveyancing', 'Employment Law', 'Criminal Law',
  'Immigration', 'Wills & Probate', 'Personal Injury', 'Commercial Law',
  'Property Law', 'Civil Litigation', 'Housing Law', 'Debt & Finance',
];

export const EditServicesPage: React.FC = () => {
  const navigate = useNavigate();
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedAreas, setSelectedAreas] = useState<string[]>(['Family Law & Divorce', 'Conveyancing']);
  const [specialisms, setSpecialisms] = useState<string[]>(['Divorce', 'Property Purchase']);

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    setDirty(false);
    setSubmitted(true);
  };

  return (
    <>
      <SEOHead title="Edit Services | Solicitor Portal" />
      <div className="p-6 max-w-2xl space-y-6 pb-24">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Services & Specialisms</h1>
          <p className="text-sm text-gray-500 mt-0.5">Update the areas of law you offer.</p>
        </div>

        {submitted && <ChangesReviewedNotice />}

        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-6">
          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Practice Areas</h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {PRACTICE_AREAS.map((area) => (
                <label key={area} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedAreas.includes(area)}
                    onChange={(e) => {
                      setDirty(true);
                      setSelectedAreas((prev) =>
                        e.target.checked ? [...prev, area] : prev.filter((a) => a !== area)
                      );
                    }}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-sm text-gray-700">{area}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Specialisms</h2>
            <SpecialismTagPicker
              value={specialisms}
              onChange={(tags) => { setSpecialisms(tags); setDirty(true); }}
            />
          </div>
        </div>
      </div>

      <PortalStickyFooter
        dirty={dirty}
        saving={saving}
        onCancel={() => navigate(-1)}
        onSave={handleSave}
      />
    </>
  );
};
