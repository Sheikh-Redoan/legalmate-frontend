import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useOnboardingStore } from '../store/useOnboardingStore';
import { OnboardingStepper } from '../components/OnboardingStepper';
import { ImageDropzone } from '../components/ImageDropzone';
import { SpecialismTagPicker } from '../components/SpecialismTagPicker';
import { DynamicFeeRow } from '../components/DynamicFeeRow';
import { LocationMapPreview } from '../components/LocationMapPreview';
import { PublicListingPreviewCard } from '../components/PublicListingPreviewCard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { SEOHead } from '@/components/seo/SEOHead';

const PRACTICE_AREAS = [
  'Family Law & Divorce', 'Conveyancing', 'Employment Law', 'Criminal Law',
  'Immigration', 'Wills & Probate', 'Personal Injury', 'Commercial Law',
  'Property Law', 'Civil Litigation', 'Housing Law', 'Debt & Finance',
];

export const SolicitorOnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentStep, formData, nextStep, prevStep, updateFormData } = useOnboardingStore();

  const handleNext = () => {
    if (currentStep < 6) {
      nextStep();
    } else {
      navigate('/solicitor/portal/onboarding/success');
    }
  };

  return (
    <>
      <SEOHead title="Set Up Your Profile | LegalMate" />
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center text-white font-bold text-sm">L</div>
              <span className="font-semibold text-gray-900">LegalMate</span>
            </div>
            <span className="text-sm text-gray-500">Step {currentStep} of 6</span>
          </div>
        </div>

        <div className="flex-1 max-w-3xl mx-auto w-full px-4 py-10">
          {/* Stepper */}
          <div className="mb-10">
            <OnboardingStepper currentStep={currentStep} />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            {/* Step 1: Personal & Firm */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Personal & Firm Details</h2>
                  <p className="text-sm text-gray-500 mt-1">Tell us about you and your firm.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    value={formData.firstName}
                    onChange={(e) => updateFormData({ firstName: e.target.value })}
                    placeholder="Harriet"
                  />
                  <Input
                    label="Last Name"
                    value={formData.lastName}
                    onChange={(e) => updateFormData({ lastName: e.target.value })}
                    placeholder="Clarke"
                  />
                </div>
                <Input
                  label="Firm Name"
                  value={formData.firmName}
                  onChange={(e) => updateFormData({ firmName: e.target.value })}
                  placeholder="Clarke Legal LLP"
                />
                <Input
                  label="SRA Number"
                  value={formData.sraNumber}
                  onChange={(e) => updateFormData({ sraNumber: e.target.value })}
                  placeholder="12345678"
                />
                <Input
                  label="Job Title"
                  value={formData.jobTitle}
                  onChange={(e) => updateFormData({ jobTitle: e.target.value })}
                  placeholder="Senior Solicitor"
                />
                <Textarea
                  label="Professional Bio"
                  value={formData.bio}
                  onChange={(e) => updateFormData({ bio: e.target.value })}
                  placeholder="Write a brief professional summary (200–400 words)..."
                  rows={5}
                />
              </div>
            )}

            {/* Step 2: Practice Areas */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Practice Areas & Specialisms</h2>
                  <p className="text-sm text-gray-500 mt-1">Select the areas of law you practise.</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Practice Areas</label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {PRACTICE_AREAS.map((area) => (
                      <label key={area} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.practiceAreas.includes(area)}
                          onChange={(e) => {
                            const next = e.target.checked
                              ? [...formData.practiceAreas, area]
                              : formData.practiceAreas.filter((a) => a !== area);
                            updateFormData({ practiceAreas: next });
                          }}
                          className="w-4 h-4 text-blue-600 rounded"
                        />
                        <span className="text-sm text-gray-700">{area}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Specialisms</label>
                  <SpecialismTagPicker
                    value={formData.specialisms}
                    onChange={(tags) => updateFormData({ specialisms: tags })}
                  />
                </div>
              </div>
            )}

            {/* Step 3: Fees */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Fee Structures</h2>
                  <p className="text-sm text-gray-500 mt-1">Add your fee types so clients know what to expect.</p>
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.freeConsultation}
                    onChange={(e) => updateFormData({ freeConsultation: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-700">Offer free initial consultation</span>
                    <p className="text-xs text-gray-400">This will appear as a green badge on your listing.</p>
                  </div>
                </label>
                <DynamicFeeRow
                  value={formData.feeStructures}
                  onChange={(rows) => updateFormData({ feeStructures: rows })}
                />
              </div>
            )}

            {/* Step 4: Location */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Office Location</h2>
                  <p className="text-sm text-gray-500 mt-1">Help clients find your office.</p>
                </div>
                <Input
                  label="Office Address"
                  value={formData.officeAddress}
                  onChange={(e) => updateFormData({ officeAddress: e.target.value })}
                  placeholder="123 King Street, Manchester"
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Postcode"
                    value={formData.postcode}
                    onChange={(e) => updateFormData({ postcode: e.target.value.toUpperCase() })}
                    placeholder="M2 4WU"
                  />
                  <Input
                    label="City / Town"
                    value={formData.city}
                    onChange={(e) => updateFormData({ city: e.target.value })}
                    placeholder="Manchester"
                  />
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.remoteAvailable}
                    onChange={(e) => updateFormData({ remoteAvailable: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">Available for remote/video consultations</span>
                </label>
                <LocationMapPreview postcode={formData.postcode} city={formData.city} />
              </div>
            )}

            {/* Step 5: Photo */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Profile Photo</h2>
                  <p className="text-sm text-gray-500 mt-1">A professional photo builds trust with clients.</p>
                </div>
                <ImageDropzone
                  value={formData.photoUrl}
                  onChange={(url) => updateFormData({ photoUrl: url })}
                />
              </div>
            )}

            {/* Step 6: Review */}
            {currentStep === 6 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Review & Publish</h2>
                  <p className="text-sm text-gray-500 mt-1">Preview your listing before submitting for review.</p>
                </div>
                <div className="flex justify-center">
                  <PublicListingPreviewCard data={formData} />
                </div>
                <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                  <h3 className="text-sm font-semibold text-gray-700">Summary</h3>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-600">
                    <span>Practice Areas</span><span className="font-medium">{formData.practiceAreas.length}</span>
                    <span>Specialisms</span><span className="font-medium">{formData.specialisms.length}</span>
                    <span>Fee Structures</span><span className="font-medium">{formData.feeStructures.length}</span>
                    <span>Free Consultation</span><span className="font-medium">{formData.freeConsultation ? 'Yes' : 'No'}</span>
                    <span>Location</span><span className="font-medium">{formData.postcode || '—'}</span>
                  </div>
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.agreedToTerms}
                    onChange={(e) => updateFormData({ agreedToTerms: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-sm text-gray-700">
                    I confirm the information is accurate and I agree to the{' '}
                    <a href="/terms" className="text-blue-700 hover:underline">Terms & Conditions</a>
                  </span>
                </label>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
              >
                Back
              </Button>
              <Button
                onClick={handleNext}
                disabled={currentStep === 6 && !formData.agreedToTerms}
              >
                {currentStep === 6 ? 'Submit for Review' : 'Continue'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
