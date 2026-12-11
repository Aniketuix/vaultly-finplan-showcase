"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import {
  INITIAL_CARDS,
  INITIAL_IN_OUT,
  INITIAL_RECIPIENTS,
  INITIAL_TRANSACTIONS,
  INITIAL_USER,
} from "@/data/mockData";
import { BankCard, InOutItem, Recipient, ScreenId, ThemeMode, Transaction } from "@/types/app";

interface PendingTransfer {
  recipient: Recipient;
  amount: number;
  note: string;
  cardId: string;
  kind: "transfer" | "request" | "qr";
}

interface PendingBill {
  provider: string;
  customerId: string;
  amount: number;
  cardId: string;
  serviceName: string;
}

interface AppContextValue {
  screen: ScreenId;
  history: ScreenId[];
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  toggleTheme: () => void;
  balanceVisible: boolean;
  setBalanceVisible: (v: boolean) => void;
  user: typeof INITIAL_USER;
  updateUser: (patch: Partial<typeof INITIAL_USER>) => void;
  cards: BankCard[];
  totalBalance: number;
  selectedCardId: string;
  setSelectedCardId: (id: string) => void;
  updateCard: (id: string, patch: Partial<BankCard>) => void;
  addCard: (card: Omit<BankCard, "id">) => void;
  recipients: Recipient[];
  addRecipient: (rec: Omit<Recipient, "id">) => Recipient;
  selectedRecipient: Recipient;
  setSelectedRecipient: (rec: Recipient) => void;
  transactions: Transaction[];
  inOutItems: InOutItem[];
  selectedInOut: InOutItem | null;
  setSelectedInOut: (item: InOutItem | null) => void;
  pendingTransfer: PendingTransfer | null;
  setPendingTransfer: (p: PendingTransfer | null) => void;
  pendingBill: PendingBill | null;
  setPendingBill: (b: PendingBill | null) => void;
  lastReceipt: Transaction | null;
  setLastReceipt: (tx: Transaction | null) => void;
  executeTransfer: () => Transaction | null;
  executeRequest: () => InOutItem | null;
  executeBillPayment: () => Transaction | null;
  notifPrefs: {
    transactions: boolean;
    promotions: boolean;
    security: boolean;
    billReminders: boolean;
  };
  setNotifPrefs: React.Dispatch<
    React.SetStateAction<{
      transactions: boolean;
      promotions: boolean;
      security: boolean;
      billReminders: boolean;
    }>
  >;
  language: string;
  setLanguage: (lang: string) => void;
  biometricEnabled: boolean;
  setBiometricEnabled: (v: boolean) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  navigate: (to: ScreenId) => void;
  jumpTo: (to: ScreenId) => void;
  goBack: () => void;
  resetDemo: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<ScreenId>("splash");
  const [history, setHistory] = useState<ScreenId[]>([]);
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [user, setUser] = useState(INITIAL_USER);
  const [cards, setCards] = useState<BankCard[]>(INITIAL_CARDS);
  const [selectedCardId, setSelectedCardId] = useState<string>(INITIAL_CARDS[0].id);
  const [recipients, setRecipients] = useState<Recipient[]>(INITIAL_RECIPIENTS);
  const [selectedRecipient, setSelectedRecipient] = useState<Recipient>(INITIAL_RECIPIENTS[0]);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [inOutItems, setInOutItems] = useState<InOutItem[]>(INITIAL_IN_OUT);
  const [selectedInOut, setSelectedInOut] = useState<InOutItem | null>(INITIAL_IN_OUT[0]);
  const [pendingTransfer, setPendingTransfer] = useState<PendingTransfer | null>(null);
  const [pendingBill, setPendingBill] = useState<PendingBill | null>(null);
  const [lastReceipt, setLastReceipt] = useState<Transaction | null>(INITIAL_TRANSACTIONS[0]);
  const [notifPrefs, setNotifPrefs] = useState({
    transactions: true,
    promotions: false,
    security: true,
    billReminders: true,
  });
  const [language, setLanguage] = useState("English (US)");
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const navigate = useCallback(
    (to: ScreenId) => {
      setHistory((prev) => [...prev, screen]);
      setScreen(to);
    },
    [screen]
  );

  const jumpTo = useCallback((to: ScreenId) => {
    setHistory([]);
    setScreen(to);
  }, []);

  const goBack = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) {
        setScreen("home");
        return [];
      }
      const next = [...prev];
      const last = next.pop()!;
      setScreen(last);
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const updateUser = useCallback((patch: Partial<typeof INITIAL_USER>) => {
    setUser((prev) => ({ ...prev, ...patch }));
  }, []);

  const updateCard = useCallback((id: string, patch: Partial<BankCard>) => {
    setCards((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }, []);

  const addCard = useCallback((card: Omit<BankCard, "id">) => {
    const newCard: BankCard = { ...card, id: `card-${Date.now()}` };
    setCards((prev) => [...prev, newCard]);
    setSelectedCardId(newCard.id);
  }, []);

  const addRecipient = useCallback((rec: Omit<Recipient, "id">) => {
    const created: Recipient = { ...rec, id: `rec-${Date.now()}` };
    setRecipients((prev) => [created, ...prev]);
    setSelectedRecipient(created);
    return created;
  }, []);

  const totalBalance = useMemo(
    () => cards.reduce((acc, c) => acc + c.balance, 0),
    [cards]
  );

  const executeTransfer = useCallback(() => {
    if (!pendingTransfer) return null;
    const { recipient, amount, cardId, note } = pendingTransfer;
    setCards((prev) =>
      prev.map((c) =>
        c.id === cardId ? { ...c, balance: Math.max(0, Number((c.balance - amount).toFixed(2))) } : c
      )
    );
    const tx: Transaction = {
      id: `tx-${Date.now()}`,
      title: recipient.name,
      subtitle: note || "Transfer",
      category: "Transfer",
      type: "expense",
      amount,
      timeAgo: "Just now",
      date: "Dec 11, 2026 · Just now",
      referenceId: `VLT-${Math.floor(100000 + Math.random() * 900000)}`,
      iconType: "transfer",
      counterparty: recipient.name,
    };
    setTransactions((prev) => [tx, ...prev]);
    setLastReceipt(tx);
    return tx;
  }, [pendingTransfer]);

  const executeRequest = useCallback(() => {
    if (!pendingTransfer) return null;
    const { recipient, amount, note } = pendingTransfer;
    const item: InOutItem = {
      id: `io-${Date.now()}`,
      name: recipient.name,
      avatar: recipient.avatar,
      amount,
      kind: "request",
      status: "Pending",
      date: "Dec 11, 2026",
      note: note || "Payment request",
    };
    setInOutItems((prev) => [item, ...prev]);
    setSelectedInOut(item);
    return item;
  }, [pendingTransfer]);

  const executeBillPayment = useCallback(() => {
    if (!pendingBill) return null;
    const { provider, amount, cardId, serviceName } = pendingBill;
    setCards((prev) =>
      prev.map((c) =>
        c.id === cardId ? { ...c, balance: Math.max(0, Number((c.balance - amount).toFixed(2))) } : c
      )
    );
    const tx: Transaction = {
      id: `tx-${Date.now()}`,
      title: provider,
      subtitle: serviceName,
      category: "Bill",
      type: "expense",
      amount,
      timeAgo: "Just now",
      date: "Dec 11, 2026 · Just now",
      referenceId: `VLT-${Math.floor(100000 + Math.random() * 900000)}`,
      iconType: "electricity",
      counterparty: provider,
    };
    setTransactions((prev) => [tx, ...prev]);
    setLastReceipt(tx);
    return tx;
  }, [pendingBill]);

  const resetDemo = useCallback(() => {
    setUser(INITIAL_USER);
    setCards(INITIAL_CARDS);
    setSelectedCardId(INITIAL_CARDS[0].id);
    setRecipients(INITIAL_RECIPIENTS);
    setSelectedRecipient(INITIAL_RECIPIENTS[0]);
    setTransactions(INITIAL_TRANSACTIONS);
    setInOutItems(INITIAL_IN_OUT);
    setPendingTransfer(null);
    setPendingBill(null);
    setBalanceVisible(true);
    setHistory([]);
    setScreen("splash");
    showToast("Restarted from Splash & Onboarding");
  }, [showToast]);

  const value: AppContextValue = {
    screen,
    history,
    theme,
    setTheme,
    toggleTheme,
    balanceVisible,
    setBalanceVisible,
    user,
    updateUser,
    cards,
    totalBalance,
    selectedCardId,
    setSelectedCardId,
    updateCard,
    addCard,
    recipients,
    addRecipient,
    selectedRecipient,
    setSelectedRecipient,
    transactions,
    inOutItems,
    selectedInOut,
    setSelectedInOut,
    pendingTransfer,
    setPendingTransfer,
    pendingBill,
    setPendingBill,
    lastReceipt,
    setLastReceipt,
    executeTransfer,
    executeRequest,
    executeBillPayment,
    notifPrefs,
    setNotifPrefs,
    language,
    setLanguage,
    biometricEnabled,
    setBiometricEnabled,
    toast,
    showToast,
    navigate,
    jumpTo,
    goBack,
    resetDemo,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
