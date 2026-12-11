"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AppProvider, useApp } from "@/context/AppContext";
import { PortfolioShowcase } from "@/components/ui/PortfolioShowcase";
import { OnboardingScreen, SplashScreen } from "@/components/screens/OnboardingFlow";
import {
  AuthHubScreen,
  ForgotCodeScreen,
  ForgotMethodScreen,
  ForgotNewPasswordScreen,
  ForgotSuccessScreen,
  LoginScreen,
  RegisterScreen,
} from "@/components/screens/AuthFlow";
import {
  KycCountryScreen,
  KycCreatePinScreen,
  KycFaceIntroScreen,
  KycFaceScanScreen,
  KycFaceSuccessScreen,
  KycFillProfileScreen,
  KycFingerprintScreen,
  KycScanIdScreen,
  KycVerifyScreen,
} from "@/components/screens/KycFlow";
import {
  AllServicesScreen,
  HomeScreen,
  NotificationsScreen,
} from "@/components/screens/HomeFlow";
import { ActivityScreen, AllTransactionsScreen } from "@/components/screens/ActivityFlow";
import {
  AddRecipientScreen,
  InOutDetailScreen,
  InOutPaymentScreen,
  PayBillConfirmScreen,
  PayBillScreen,
  RecipientsScreen,
  RequestMoneyScreen,
  RequestReceiptScreen,
  TransferConfirmScreen,
  TransferPinScreen,
  TransferReceiptScreen,
  TransferScreen,
} from "@/components/screens/PaymentsFlow";
import {
  CardCreateScreen,
  CardDetailScreen,
  CardLimitScreen,
  MyCardScreen,
} from "@/components/screens/CardFlow";
import { ScanQrScreen } from "@/components/screens/ScanQrScreen";
import {
  EditProfileScreen,
  ProfileContactScreen,
  ProfileNotificationsScreen,
  ProfileScreen,
  ProfileSecurityScreen,
} from "@/components/screens/ProfileFlow";

function ScreenRouter() {
  const { screen } = useApp();

  const renderScreen = () => {
    switch (screen) {
      case "splash":
        return <SplashScreen />;
      case "onboarding-1":
        return <OnboardingScreen slideIndex={0} />;
      case "onboarding-2":
        return <OnboardingScreen slideIndex={1} />;
      case "onboarding-3":
        return <OnboardingScreen slideIndex={2} />;
      case "auth":
        return <AuthHubScreen />;
      case "login-email":
        return <LoginScreen mode="email" />;
      case "login-phone":
        return <LoginScreen mode="phone" />;
      case "register":
        return <RegisterScreen />;
      case "forgot-method":
        return <ForgotMethodScreen />;
      case "forgot-code":
        return <ForgotCodeScreen />;
      case "forgot-new-password":
        return <ForgotNewPasswordScreen />;
      case "forgot-success":
        return <ForgotSuccessScreen />;
      case "kyc-verify":
        return <KycVerifyScreen />;
      case "kyc-country":
        return <KycCountryScreen />;
      case "kyc-scan-id":
        return <KycScanIdScreen />;
      case "kyc-fill-profile":
        return <KycFillProfileScreen />;
      case "kyc-create-pin":
        return <KycCreatePinScreen />;
      case "kyc-fingerprint":
        return <KycFingerprintScreen />;
      case "kyc-face-intro":
        return <KycFaceIntroScreen />;
      case "kyc-face-scan":
        return <KycFaceScanScreen />;
      case "kyc-face-success":
        return <KycFaceSuccessScreen />;
      case "home":
        return <HomeScreen />;
      case "all-services":
        return <AllServicesScreen />;
      case "notifications":
        return <NotificationsScreen />;
      case "activity":
        return <ActivityScreen />;
      case "all-transactions":
        return <AllTransactionsScreen />;
      case "scan-qr":
        return <ScanQrScreen />;
      case "my-card":
        return <MyCardScreen />;
      case "card-detail":
        return <CardDetailScreen />;
      case "card-limit":
        return <CardLimitScreen />;
      case "card-create":
        return <CardCreateScreen />;
      case "transfer":
        return <TransferScreen />;
      case "recipients":
        return <RecipientsScreen />;
      case "add-recipient":
        return <AddRecipientScreen />;
      case "transfer-confirm":
        return <TransferConfirmScreen />;
      case "transfer-pin":
        return <TransferPinScreen />;
      case "transfer-receipt":
        return <TransferReceiptScreen />;
      case "request-money":
        return <RequestMoneyScreen />;
      case "request-receipt":
        return <RequestReceiptScreen />;
      case "in-out-payment":
        return <InOutPaymentScreen />;
      case "in-out-detail":
        return <InOutDetailScreen />;
      case "pay-bill":
        return <PayBillScreen />;
      case "pay-bill-confirm":
        return <PayBillConfirmScreen />;
      case "profile":
        return <ProfileScreen />;
      case "edit-profile":
        return <EditProfileScreen />;
      case "profile-notifications":
        return <ProfileNotificationsScreen />;
      case "profile-security":
        return <ProfileSecurityScreen />;
      case "profile-contact":
        return <ProfileContactScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={screen}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full"
      >
        {renderScreen()}
      </motion.div>
    </AnimatePresence>
  );
}

export function VaultlyApp() {
  return (
    <AppProvider>
      <PortfolioShowcase>
        <ScreenRouter />
      </PortfolioShowcase>
    </AppProvider>
  );
}
