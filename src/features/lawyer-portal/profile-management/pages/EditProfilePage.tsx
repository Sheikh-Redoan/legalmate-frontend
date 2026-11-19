import React, { useState } from 'react';
import { SEOHead } from '@/components/seo/SEOHead';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { PortalStickyFooter } from '../../layout/PortalStickyFooter';
import { ChangesReviewedNotice } from '../../layout/ChangesReviewedNotice';
import { ImageDropzone } from '../../onboarding/components/ImageDropzone';
import { useAuthStore } from '@/stores/useAuthStore';
import { useNavigate } from 'react-router-dom';

export const EditProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    firstName: user?.name?.split(' ')[0] ?? '',
    lastName: user?.name?.split(' ')[1] ?? '',
    firmName: '',
    jobTitle: '',
    sraNumber: '',
    bio: '',
    photoUrl: null as string | null,
  });

  const update = (field: keyof typeof form, value: string | null) => {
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
      <SEOHead title="Edit Profile | Solicitor Portal" />
      <div className="p-6 max-w-2xl space-y-6 pb-24">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Edit Profile</h1>
          <p className="text-sm text-gray-500 mt-0.5">Changes will be reviewed before going live.</p>
        </div>

        {submitted && <ChangesReviewedNotice />}

        {/* Photo */}
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Profile Photo</h2>
          <ImageDropzone value={form.photoUrl} onChange={(url) => update('photoUrl', url)} />
        </div>

        {/* Basic info */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <h2 className="text-sm font-semibold text-gray-700">Personal Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <Input label="First Name" value={form.firstName} onChange={(e) => update('firstName', e.target.value)} />
            <Input label="Last Name" value={form.lastName} onChange={(e) => update('lastName', e.target.value)} />
          </div>
          <Input label="Firm Name" value={form.firmName} onChange={(e) => update('firmName', e.target.value)} />
          <Input label="Job Title" value={form.jobTitle} onChange={(e) => update('jobTitle', e.target.value)} />
          <Input label="SRA Number" value={form.sraNumber} onChange={(e) => update('sraNumber', e.target.value)} />
          <Textarea
            label="Professional Bio"
            value={form.bio}
            onChange={(e) => update('bio', e.target.value)}
            rows={5}
            placeholder="Describe your experience and approach..."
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
