import React, { useEffect, useState } from "react";
import { SEOHead } from "@/components/seo/SEOHead";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { PortalStickyFooter } from "../../layout/PortalStickyFooter";
import { ChangesReviewedNotice } from "../../layout/ChangesReviewedNotice";
import { ImageDropzone } from "../../onboarding/components/ImageDropzone";
import { useAuthStore } from "@/stores/useAuthStore";
import { useNavigate } from "react-router-dom";
import { UploadCloud, X } from "lucide-react";
import { InfoIcon } from "lucide-react";

import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { lawyerPortalApi } from "../../services/lawyerPortalApi";

export const EditProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    full_name: user?.name ?? "",
    job_title: "Senior Family Law Solicitor",
    sra_number: "SRA-682194",
    bio: "",
    experience_years: "12",
    languages: "English, Spanish",
    avatar: null as File | null,
  });

  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  const update = (field: keyof typeof form, value: string | File | null) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setDirty(true);
  };

  const handlePhotoChange = (file?: File) => {
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      alert("Please select a JPG or PNG image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be under 5MB.");
      return;
    }

    setPhotoUrl(URL.createObjectURL(file));
    update("avatar", file);
  };

  const handleSave = async () => {

    setSaving(true);
    try{
      const formData = new FormData();
  
      formData.append("full_name", form.full_name);
      formData.append("job_title", form.job_title);
      formData.append("sra_number", form.sra_number);
      formData.append("bio", form.bio);
      formData.append("experience_years", form.experience_years);
      formData.append("languages", form.languages); 
      if (form.avatar) {
        formData.append("avatar", form.avatar);
      } 
      
      const res = await lawyerPortalApi.updateProfile(formData)
      console.log("updateProfile" ,res)
      setSubmitted(true);

    }catch(err) {
      console.error(err)
      setSaving(false);
      setDirty(false);

    }
 
  };

  return (
    <>
      <SEOHead title="Edit Profile | Solicitor Portal" />
      <div className="p-6   space-y-6 pb-24">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">My Profile</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Your name, firm, photo and introduction.
          </p>
        </div>

        {submitted && <ChangesReviewedNotice />}

        {/* Basic info */}
        <div className="space-y-5 rounded-xl border border-gray-100 bg-white p-6">
          <h2 className="text-sm font-semibold text-gray-700">
            Personal Information
          </h2>

          <Input
            label="Full Name"
            required
            value={form.full_name}
            onChange={(e) => update("full_name", e.target.value)}
          />

          <div>
            <div className="mb-2 text-xs text-gray-600">
              Profile Photo <span className="text-gray-400">Optional</span>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              {photoUrl && (
                <div className="h-[84px] w-[84px] shrink-0 overflow-hidden rounded-xl">
                  <img
                    src={photoUrl}
                    alt="Avatar"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <label className="flex min-h-[124px] flex-1 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50/50 hover:border-blue-400">
                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  className="hidden"
                  onChange={(e) => {
                    handlePhotoChange(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
                <UploadCloud className="mb-2 h-6 w-6 text-slate-700" />
                <span className="text-xs font-medium text-gray-700">
                  Drag an image here, or browse
                </span>
                <span className="mt-1 text-[10px] text-gray-500">
                  JPG or PNG, square, at least 400×400px, up to 5MB
                </span>
              </label>
            </div>
          </div>

          <Input
            label="Job Title"
            required
            value={form.job_title}
            onChange={(e) => update("job_title", e.target.value)}
          />

          <div className="">
            <h2 className="text-sm font-medium text-muted-foreground">
              SRA Number only
            </h2>
            <InputGroup className="[--radius:9999px]">
              <InputGroupAddon className="pl-1.5 text-muted-foreground">
                SRA-
              </InputGroupAddon>
              <InputGroupInput id="input-secure-19" />
            </InputGroup>
          </div>

          <Textarea
            label="Professional Bio"
            required
            value={form.bio}
            onChange={(e) => update("bio", e.target.value)}
            rows={4}
            placeholder="Describe your experience and approach..."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Input
              label="Experience (Years)"
              type="number"
              value={form.experience_years}
              onChange={(e) => update("experience_years", e.target.value)}
            />

            <Input
              label="Languages"
              value={form.languages}
              onChange={(e) => update("languages", e.target.value)}
              placeholder="English, Spanish"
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
