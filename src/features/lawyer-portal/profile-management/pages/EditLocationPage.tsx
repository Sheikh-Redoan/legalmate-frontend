import React, { useState } from 'react';
import { SEOHead } from '@/components/seo/SEOHead';
import { Input } from '@/components/ui/Input';
import { LocationMapPreview } from '../../onboarding/components/LocationMapPreview';
import { PortalStickyFooter } from '../../layout/PortalStickyFooter';
import { ChangesReviewedNotice } from '../../layout/ChangesReviewedNotice';
import { useNavigate } from 'react-router-dom';

export const EditLocationPage: React.FC = () => {
  const navigate = useNavigate();
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ address: '', postcode: '', city: '', remote: false });

  const update = (field: keyof typeof form, value: string | boolean) => {
    setForm((f) => ({ ...f, [field]: value }));
    setDirty(true);
  };

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    setDirty(false);
    setSubmitted(true);
  };

  return (
    <>
      <SEOHead title="Edit Location | Solicitor Portal" />
      <div className="p-6 max-w-2xl space-y-6 pb-24">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Office Location</h1>
          <p className="text-sm text-gray-500 mt-0.5">Update your firm's address.</p>
        </div>

        {submitted && <ChangesReviewedNotice />}

        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <Input label="Office Address" value={form.address} onChange={(e) => update('address', e.target.value)} placeholder="123 King Street" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Postcode" value={form.postcode} onChange={(e) => update('postcode', e.target.value.toUpperCase())} placeholder="M2 4WU" />
            <Input label="City" value={form.city} onChange={(e) => update('city', e.target.value)} placeholder="Manchester" />
          </div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.remote}
              onChange={(e) => update('remote', e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="text-sm text-gray-700">Available for remote consultations</span>
          </label>
          <LocationMapPreview postcode={form.postcode} city={form.city} />
        </div>
      </div>

      <PortalStickyFooter dirty={dirty} saving={saving} onCancel={() => navigate(-1)} onSave={handleSave} />
    </>
  );
};
