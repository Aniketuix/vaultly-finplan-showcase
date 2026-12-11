export type ThemeMode = "light" | "dark";

export type ScreenId =
  | "splash"
  | "onboarding-1"
  | "onboarding-2"
  | "onboarding-3"
  | "auth"
  | "login-email"
  | "login-phone"
  | "register"
  | "forgot-method"
  | "forgot-code"
  | "forgot-new-password"
  | "forgot-success"
  | "kyc-verify"
  | "kyc-country"
  | "kyc-scan-id"
  | "kyc-fill-profile"
  | "kyc-create-pin"
  | "kyc-fingerprint"
  | "kyc-face-intro"
  | "kyc-face-scan"
  | "kyc-face-success"
  | "home"
  | "all-services"
  | "notifications"
  | "activity"
  | "all-transactions"
  | "scan-qr"
  | "my-card"
  | "card-detail"
  | "card-limit"
  | "card-create"
  | "transfer"
  | "recipients"
  | "add-recipient"
  | "transfer-confirm"
  | "transfer-pin"
  | "transfer-receipt"
  | "request-money"
  | "request-receipt"
  | "in-out-payment"
  | "in-out-detail"
  | "pay-bill"
  | "pay-bill-confirm"
  | "profile"
  | "edit-profile"
  | "profile-notifications"
  | "profile-security"
  | "profile-contact";

export type BottomTab = "home" | "activity" | "scan" | "card" | "profile";

export interface Recipient {
  id: string;
  name: string;
  handle: string;
  bank: string;
  accountNumber: string;
  avatar: string;
  online: boolean;
  favorite: boolean;
}

export interface Transaction {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  type: "expense" | "income";
  amount: number;
  timeAgo: string;
  date: string;
  referenceId: string;
  iconType: "dribbble" | "receive" | "transfer" | "electricity" | "spotify" | "apple" | "netflix" | "salary";
  counterparty?: string;
}

export interface BankCard {
  id: string;
  name: string;
  type: "VISA" | "Mastercard";
  last4: string;
  fullNumber: string;
  expiry: string;
  cvv: string;
  balance: number;
  gradient: "purple" | "gold" | "obsidian" | "emerald";
  frozen: boolean;
  contactless: boolean;
  onlinePayment: boolean;
  dailyLimit: number;
  withdrawLimit: number;
}

export interface InOutItem {
  id: string;
  name: string;
  avatar: string;
  amount: number;
  kind: "in" | "request";
  status: "Completed" | "Pending";
  date: string;
  note: string;
}
