import React, { useState } from 'react';
import { SEOHead } from '@/components/seo/SEOHead';
import { DynamicFeeRow } from '../../onboarding/components/DynamicFeeRow';
import { PortalStickyFooter } from '../../layout/PortalStickyFooter';
import { ChangesReviewedNotice } from '../../layout/ChangesReviewedNotice';
import { useNavigate } from 'react-router-dom';

export const EditFeesPage: React.FC = () => {
  const navigate = useNavigate();
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [freeConsultation, setFreeConsultation] = useState(false);
  const [fees, setFees] = useState<Array<{ type: string; description: string; from?: number; to?: number }>>([
    { type: 'Fixed Fee', description: 'Standard conveyancing', from: 1500 },
  ]);

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    setDirty(false);
    setSubmitted(true);
  };

  return (
    <>
      <SEOHead title="Edit Fees | Solicitor Portal" />
      <div className="p-6 max-w-2xl space-y-6 pb-24">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Fee Structures</h1>
          <p className="text-sm text-gray-500 mt-0.5">Update your pricing information.</p>
        </div>

        {submitted && <ChangesReviewedNotice />}

        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-6">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={freeConsultation}
              onChange={(e) => { setFreeConsultation(e.target.checked); setDirty(true); }}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <div>
              <span className="text-sm font-medium text-gray-700">Offer free initial consultation</span>
              <p className="text-xs text-gray-400">Displays as a green badge on your public listing.</p>
            </div>
          </label>

          <DynamicFeeRow
            value={fees}
            onChange={(rows) => { setFees(rows); setDirty(true); }}
          />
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
