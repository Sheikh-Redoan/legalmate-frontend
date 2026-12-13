import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import {
  SolicitorGuard,
  SolicitorPortalLayout,
} from '../features/lawyer-portal/layout/SolicitorPortalLayout';

// Public pages
import { HomePage } from '../features/public/pages/HomePage';
import { PracticeAreasPage } from '../features/public/pages/PracticeAreasPage';
import { ForSolicitorsPage } from '../features/public/pages/ForSolicitorsPage';
import { SolicitorListingPage } from '../features/solicitors/pages/SolicitorListingPage';
import { SolicitorDetailPage } from '../features/solicitors/pages/SolicitorDetailPage';
import { ComparePage } from '../features/compare/pages/ComparePage';
import { StaticPage } from '../features/public/pages/StaticPages';
import { PublicContentPage } from '../features/public/pages/PublicContentPage';

// Auth pages
import { ClientLoginPage } from '../features/auth/pages/ClientLoginPage';
import { ClientRegisterPage } from '../features/auth/pages/ClientRegisterPage';
import { ClientVerifyEmailPage } from '../features/auth/pages/ClientVerifyEmailPage';
import { SolicitorLoginPage } from '../features/auth/pages/SolicitorLoginPage';
import { SolicitorRegisterPage } from '../features/auth/pages/SolicitorRegisterPage';
import { SolicitorVerifyOtpPage } from '../features/auth/pages/SolicitorVerifyOtpPage';
import { SolicitorVerifiedSuccessPage } from '../features/auth/pages/SolicitorVerifiedSuccessPage';
import { SolicitorForgotPasswordPage } from '../features/auth/pages/SolicitorForgotPasswordPage';
import { SolicitorResetSentPage } from '../features/auth/pages/SolicitorResetSentPage';
import { SolicitorNewPasswordPage } from '../features/auth/pages/SolicitorNewPasswordPage';

// Client portal
import { MyAccountPage } from '../features/client-portal/pages/MyAccountPage';

// Solicitor onboarding
import { SolicitorOnboardingPage } from '../features/lawyer-portal/onboarding/pages/SolicitorOnboardingPage';
import { OnboardingSuccessPage } from '../features/lawyer-portal/onboarding/pages/OnboardingSuccessPage';

// Solicitor portal pages
import { OverviewPage } from '../features/lawyer-portal/overview/pages/OverviewPage';
import { EditProfilePage } from '../features/lawyer-portal/profile-management/pages/EditProfilePage';
import { EditServicesPage } from '../features/lawyer-portal/profile-management/pages/EditServicesPage';
import { EditFeesPage } from '../features/lawyer-portal/profile-management/pages/EditFeesPage';
import { EditLocationPage } from '../features/lawyer-portal/profile-management/pages/EditLocationPage';
import { ReviewsSettingsPage } from '../features/lawyer-portal/profile-management/pages/ReviewsSettingsPage';
import { EnquiriesListPage } from '../features/lawyer-portal/enquiries/pages/EnquiriesListPage';
import { EnquiryDetailPage } from '../features/lawyer-portal/enquiries/pages/EnquiryDetailPage';
import { NotificationsPage } from '../features/lawyer-portal/profile-management/pages/NotificationsPage';
import { AccountSettingsPage } from '../features/lawyer-portal/profile-management/pages/AccountSettingsPage';

function DirectoryRedirect() {
  const { search } = useLocation();
  return <Navigate to={{ pathname: '/solicitors', search }} replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public layout */}
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/practice-areas" element={<PracticeAreasPage />} />
        <Route path="/for-solicitors" element={<ForSolicitorsPage />} />
        <Route path="/solicitors" element={<SolicitorListingPage />} />
        <Route path="/find-solicitor" element={<DirectoryRedirect />} />
        <Route path="/solicitors/:id" element={<SolicitorDetailPage />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/my-account" element={<MyAccountPage />} />
        <Route path="/privacy-policy" element={<PublicContentPage slug="privacy" />} />
        <Route path="/terms-conditions" element={<PublicContentPage slug="terms" />} />
        <Route path="/accessibility" element={<StaticPage type="accessibility" />} />
        <Route path="/about" element={<PublicContentPage slug="about" />} />
        <Route path="/faqs" element={<PublicContentPage slug="faqs" />} />
        <Route path="/contact" element={<ForSolicitorsPage />} />
      </Route>

      {/* Auth pages (no layout) */}
      <Route path="/login" element={<ClientLoginPage />} />
      <Route path="/register" element={<ClientRegisterPage />} />
      <Route path="/verify" element={<ClientVerifyEmailPage />} />
      <Route path="/solicitor/login" element={<SolicitorLoginPage />} />
      <Route path="/solicitor/register" element={<SolicitorRegisterPage />} />
      <Route path="/solicitor/verify-otp" element={<SolicitorVerifyOtpPage />} />
      <Route path="/solicitor/verified" element={<SolicitorVerifiedSuccessPage />} />
      <Route path="/solicitor/forgot-password" element={<SolicitorForgotPasswordPage />} />
      <Route path="/solicitor/reset-sent" element={<SolicitorResetSentPage />} />
      <Route path="/solicitor/new-password" element={<SolicitorNewPasswordPage />} />

      {/* Solicitor onboarding */}
      <Route element={<SolicitorGuard />}>
        <Route path="/solicitor/onboarding" element={<SolicitorOnboardingPage />} />
        <Route path="/solicitor/onboarding/success" element={<OnboardingSuccessPage />} />

        {/* Solicitor portal */}
        <Route path="/solicitor/portal" element={<SolicitorPortalLayout />}>
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<OverviewPage />} />
          <Route path="profile" element={<EditProfilePage />} />
          <Route path="services" element={<EditServicesPage />} />
          <Route path="fees" element={<EditFeesPage />} />
          <Route path="location" element={<EditLocationPage />} />
          <Route path="reviews" element={<ReviewsSettingsPage />} />
          <Route path="enquiries" element={<EnquiriesListPage />} />
          <Route path="enquiries/:id" element={<EnquiryDetailPage />} />
          <Route path="appointments" element={<Navigate to="../overview" replace />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="settings" element={<AccountSettingsPage />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
