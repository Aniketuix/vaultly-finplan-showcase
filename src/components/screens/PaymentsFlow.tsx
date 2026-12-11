"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Plus,
  Search,
  Send,
  Share2,
  Star,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { MobileShell, ScreenHeader } from "@/components/ui/MobileShell";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function TransferScreen() {
  const {
    theme,
    cards,
    selectedCardId,
    setSelectedCardId,
    selectedRecipient,
    navigate,
    setPendingTransfer,
  } = useApp();
  const [amount, setAmount] = useState("250");
  const [note, setNote] = useState("Design collaboration");
  const isDark = theme === "dark";

  const selectedCard = cards.find((c) => c.id === selectedCardId) ?? cards[0];
  const numericAmount = Math.max(0, Number(amount) || 0);
  const remainingAfter = Math.max(0, selectedCard.balance - numericAmount);

  const handleContinue = () => {
    if (numericAmount <= 0) return;
    setPendingTransfer({
      recipient: selectedRecipient,
      amount: numericAmount,
      note,
      cardId: selectedCard.id,
      kind: "transfer",
    });
    navigate("transfer-confirm");
  };

  return (
    <MobileShell>
      <ScreenHeader title="Transfer Money" />
      <div className="flex flex-col gap-4 px-5 pb-8">
        {/* Recipient Picker Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#666d80]">Send To</span>
            <button
              type="button"
              onClick={() => navigate("recipients")}
              className="text-xs font-semibold text-[#793de2]"
            >
              Change
            </button>
          </div>
          <motion.button
            key={selectedRecipient.id}
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => navigate("recipients")}
            className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition ${
              isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white shadow-xs"
            }`}
          >
            <div className="flex items-center gap-3">
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="relative"
              >
                <img
                  src={selectedRecipient.avatar}
                  alt={selectedRecipient.name}
                  className="size-11 rounded-full object-cover ring-2 ring-[#793de2]/30"
                />
                {selectedRecipient.online && (
                  <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-[#40c4aa] ring-2 ring-white dark:ring-[#252634]" />
                )}
              </motion.div>
              <div>
                <div className={`text-sm font-semibold ${isDark ? "text-white" : "text-black"}`}>
                  {selectedRecipient.name}
                </div>
                <div className="text-xs text-[#666d80]">
                  {selectedRecipient.bank} · {selectedRecipient.handle}
                </div>
              </div>
            </div>
            <ChevronRight className="size-4 text-[#666d80]" />
          </motion.button>
        </motion.div>

        {/* Animated Amount Box */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className={`relative overflow-hidden rounded-2xl border p-5 text-center ${
            isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white shadow-xs"
          }`}
        >
          <p className="text-xs font-medium text-[#666d80]">Enter Amount</p>
          <motion.div
            key={amount}
            initial={{ scale: 0.96 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 450, damping: 26 }}
            className="mt-2 flex items-center justify-center gap-1"
          >
            <span className="text-2xl font-semibold text-[#793de2]">$</span>
            <input
              type="number"
              min="1"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={`w-36 bg-transparent text-center text-4xl font-semibold tabular-nums outline-none ${
                isDark ? "text-white" : "text-black"
              }`}
            />
          </motion.div>

          {/* Animated Preset Chips */}
          <div className="mt-4 flex justify-center gap-2">
            {["50", "100", "250", "500"].map((preset) => {
              const isSelected = amount === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(preset)}
                  className={`relative rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                    isSelected
                      ? "text-white"
                      : isDark
                        ? "bg-[#1a1b25] text-white/75 hover:text-white"
                        : "bg-[#eceff3] text-[#272835] hover:bg-[#dfe1e7]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="transfer-preset-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#793de2] shadow-sm shadow-[#793de2]/40"
                    />
                  )}
                  <span className="relative z-10">${preset}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-3 text-[11px] text-[#666d80]">
            Remaining on {selectedCard.name}:{" "}
            <AnimatedCounter
              value={remainingAfter}
              duration={0.35}
              className="font-semibold text-[#40c4aa]"
            />
          </p>
        </motion.div>

        {/* Animated Source Card Selector */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <label className="mb-2 block text-xs font-semibold text-[#666d80]">Pay From</label>
          <div className="grid grid-cols-2 gap-2.5">
            {cards.map((c) => {
              const active = c.id === selectedCard.id;
              return (
                <motion.button
                  key={c.id}
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedCardId(c.id)}
                  className={`relative rounded-2xl border p-3 text-left transition ${
                    active
                      ? "border-[#793de2] bg-[#793de2]/10"
                      : isDark
                        ? "border-[#383b4e] bg-[#252634]"
                        : "border-[#dfe1e7] bg-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="transfer-card-indicator"
                      transition={{ type: "spring", stiffness: 400, damping: 28 }}
                      className="absolute right-2.5 top-2.5 size-2 rounded-full bg-[#793de2]"
                    />
                  )}
                  <div className="flex items-center gap-1.5">
                    <span className={`text-xs font-semibold ${isDark ? "text-white" : "text-black"}`}>
                      {c.name}
                    </span>
                    <span className="text-[10px] text-[#666d80]">••{c.last4}</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#793de2] tabular-nums">
                    ${c.balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          <label className="mb-1.5 block text-xs font-semibold text-[#666d80]">Note (Optional)</label>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note..."
            className={`h-[46px] w-full rounded-xl border px-4 text-sm outline-none focus:border-[#793de2] ${
              isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
            }`}
          />
        </motion.div>

        <motion.button
          type="button"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.97 }}
          disabled={numericAmount <= 0}
          onClick={handleContinue}
          className="group mt-1 flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#793de2] text-[16px] font-semibold text-white shadow-[0_8px_20px_rgba(121,61,226,0.35)] disabled:opacity-40"
        >
          <span>Send ${numericAmount.toFixed(2)}</span>
          <motion.span
            animate={{ x: [0, 3, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Send className="size-4" />
          </motion.span>
        </motion.button>
      </div>
    </MobileShell>
  );
}

export function RecipientsScreen() {
  const { theme, recipients, setSelectedRecipient, navigate, goBack } = useApp();
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"all" | "favorite">("all");
  const isDark = theme === "dark";

  const filtered = recipients.filter((r) => {
    const matchesQuery =
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.handle.toLowerCase().includes(query.toLowerCase());
    if (tab === "favorite") return matchesQuery && r.favorite;
    return matchesQuery;
  });

  return (
    <MobileShell>
      <ScreenHeader
        title="Select Recipient"
        rightSlot={
          <button
            type="button"
            onClick={() => navigate("add-recipient")}
            aria-label="Add recipient"
            className={`flex size-10 items-center justify-center rounded-full border ${
              isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
            }`}
          >
            <Plus className="size-4" />
          </button>
        }
      />
      <div className="flex flex-col gap-4 px-5 pb-8">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#666d80]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or @handle..."
            className={`h-[46px] w-full rounded-xl border pl-10 pr-4 text-sm outline-none focus:border-[#793de2] ${
              isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
            }`}
          />
        </div>

        <div className={`grid grid-cols-2 rounded-xl p-1 ${isDark ? "bg-[#252634]" : "bg-[#eceff3]"}`}>
          {(["all", "favorite"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`relative rounded-lg py-1.5 text-xs font-semibold capitalize transition ${
                tab === t ? "text-white" : "text-[#666d80]"
              }`}
            >
              {tab === t && (
                <motion.span
                  layoutId="recipient-tab-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  className="absolute inset-0 rounded-lg bg-[#793de2]"
                />
              )}
              <span className="relative z-10">{t === "all" ? "All Contacts" : "Favorites"}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2.5">
          {filtered.map((rec, idx) => (
            <motion.button
              key={rec.id}
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setSelectedRecipient(rec);
                goBack();
              }}
              className={`flex items-center justify-between rounded-2xl p-3 text-left transition ${
                isDark ? "bg-[#252634] hover:bg-[#2d2f40]" : "bg-white shadow-xs hover:bg-white/80"
              }`}
            >
              <div className="flex items-center gap-3">
                <img src={rec.avatar} alt={rec.name} className="size-11 rounded-full object-cover" />
                <div>
                  <div className={`text-sm font-semibold ${isDark ? "text-white" : "text-black"}`}>
                    {rec.name}
                  </div>
                  <div className="text-xs text-[#666d80]">
                    {rec.bank} · {rec.accountNumber}
                  </div>
                </div>
              </div>
              {rec.favorite && <Star className="size-4 fill-amber-400 text-amber-400" />}
            </motion.button>
          ))}
        </div>
      </div>
    </MobileShell>
  );
}

export function AddRecipientScreen() {
  const { theme, addRecipient, goBack, showToast } = useApp();
  const [name, setName] = useState("");
  const [bank, setBank] = useState("Vaultly Wallet");
  const [accountNumber, setAccountNumber] = useState("");
  const isDark = theme === "dark";

  const fieldClass = `h-[48px] w-full rounded-xl border px-4 text-sm outline-none focus:border-[#793de2] ${
    isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
  }`;

  const handleSave = () => {
    if (!name.trim()) return;
    addRecipient({
      name: name.trim(),
      handle: `@${name.trim().toLowerCase().replace(/\s+/g, "")}`,
      bank,
      accountNumber: accountNumber || "7720 4412 8890",
      avatar: "/assets/figma/2ffbe3c83fb17a44.png",
      online: true,
      favorite: true,
    });
    showToast(`${name.trim()} added to recipients`);
    goBack();
  };

  return (
    <MobileShell>
      <ScreenHeader title="Add New Recipient" />
      <div className="flex flex-col gap-4 px-5 pb-8">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#666d80]">Recipient Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Elena Vance"
            className={fieldClass}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#666d80]">Bank / Wallet</label>
          <select value={bank} onChange={(e) => setBank(e.target.value)} className={fieldClass}>
            <option>Vaultly Wallet</option>
            <option>Chase Bank</option>
            <option>Citibank</option>
            <option>Bank of America</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#666d80]">Account Number</label>
          <input
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            placeholder="4852 9012 3440"
            className={fieldClass}
          />
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          className="mt-4 flex h-[52px] w-full items-center justify-center rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Save Recipient
        </motion.button>
      </div>
    </MobileShell>
  );
}

export function TransferConfirmScreen() {
  const { theme, pendingTransfer, cards, navigate } = useApp();
  const isDark = theme === "dark";

  if (!pendingTransfer) {
    return (
      <MobileShell>
        <ScreenHeader title="Confirm Payment" />
        <div className="p-6 text-center text-sm text-[#666d80]">No pending transfer.</div>
      </MobileShell>
    );
  }

  const card = cards.find((c) => c.id === pendingTransfer.cardId) ?? cards[0];

  return (
    <MobileShell>
      <ScreenHeader title="Confirm Payment" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6">
        <div className="flex flex-col gap-5">
          {/* Animated Transfer Bridge Hero */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={`flex flex-col items-center rounded-3xl border p-6 text-center ${
              isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white shadow-xs"
            }`}
          >
            {/* Card -> Animated Arrow -> Recipient */}
            <div className="flex items-center justify-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-[#793de2]/15 text-[#793de2] ring-2 ring-[#793de2]/20">
                <CreditCard className="size-5" />
              </div>

              <div className="relative flex w-14 items-center justify-center overflow-hidden">
                <div className="h-[2px] w-full rounded-full bg-[#793de2]/25" />
                <motion.div
                  animate={{ x: [-20, 22] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute flex size-5 items-center justify-center rounded-full bg-[#793de2] text-white shadow"
                >
                  <ArrowRight className="size-3" />
                </motion.div>
              </div>

              <motion.img
                initial={{ scale: 0.85 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                src={pendingTransfer.recipient.avatar}
                alt={pendingTransfer.recipient.name}
                className="size-14 rounded-full object-cover ring-4 ring-[#40c4aa]/25"
              />
            </div>

            <h2 className={`mt-3.5 text-base font-semibold ${isDark ? "text-white" : "text-black"}`}>
              {pendingTransfer.recipient.name}
            </h2>
            <p className="text-xs text-[#666d80]">{pendingTransfer.recipient.bank}</p>
            <div className="mt-3 text-3xl font-semibold text-[#793de2]">
              <AnimatedCounter value={pendingTransfer.amount} duration={0.6} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className={`flex flex-col gap-3 rounded-2xl border p-4 text-sm ${
              isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white"
            }`}
          >
            <div className="flex justify-between">
              <span className="text-[#666d80]">From Card</span>
              <span className={`font-semibold ${isDark ? "text-white" : "text-black"}`}>
                {card.name} (••{card.last4})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#666d80]">Arrival</span>
              <span className="font-semibold text-[#40c4aa]">Instant</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#666d80]">Transfer Fee</span>
              <span className="font-semibold text-[#40c4aa]">Free ($0.00)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#666d80]">Note</span>
              <span className={`font-medium ${isDark ? "text-white" : "text-black"}`}>
                {pendingTransfer.note || "—"}
              </span>
            </div>
            <div className={`h-px ${isDark ? "bg-[#383b4e]" : "bg-[#dfe1e7]"}`} />
            <div className="flex justify-between text-base">
              <span className="font-semibold">Total</span>
              <span className="font-semibold text-[#793de2] tabular-nums">
                ${pendingTransfer.amount.toFixed(2)}
              </span>
            </div>
          </motion.div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("transfer-pin")}
          className="flex h-[52px] w-full items-center justify-center rounded-xl bg-[#793de2] text-[16px] font-semibold text-white shadow-[0_8px_20px_rgba(121,61,226,0.3)]"
        >
          Confirm &amp; Enter PIN
        </motion.button>
      </div>
    </MobileShell>
  );
}

export function TransferPinScreen() {
  const {
    theme,
    pendingTransfer,
    pendingBill,
    executeTransfer,
    executeBillPayment,
    navigate,
    jumpTo,
  } = useApp();
  const [pin, setPin] = useState<string[]>(["1", "2", "3", ""]);
  const [processing, setProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [doneAmount, setDoneAmount] = useState(0);
  const [doneName, setDoneName] = useState("");
  const isDark = theme === "dark";

  const pushDigit = (d: string) => {
    const idx = pin.findIndex((x) => x === "");
    if (idx === -1) return;
    const next = [...pin];
    next[idx] = d;
    setPin(next);
  };

  const popDigit = () => {
    const revIdx = [...pin].reverse().findIndex((x) => x !== "");
    if (revIdx === -1) return;
    const idx = 3 - revIdx;
    const next = [...pin];
    next[idx] = "";
    setPin(next);
  };

  const filled = pin.every((d) => d !== "");

  useEffect(() => {
    if (!processing) return;
    const t = setTimeout(() => {
      if (pendingBill) {
        const tx = executeBillPayment();
        setDoneAmount(tx?.amount ?? pendingBill.amount);
        setDoneName(pendingBill.provider);
      } else if (pendingTransfer) {
        const tx = executeTransfer();
        setDoneAmount(tx?.amount ?? pendingTransfer.amount);
        setDoneName(pendingTransfer.recipient.name);
      }
      setProcessing(false);
      setShowSuccess(true);
    }, 850);
    return () => clearTimeout(t);
  }, [processing, pendingBill, pendingTransfer, executeBillPayment, executeTransfer]);

  const handleConfirm = () => {
    if (!filled || processing) return;
    setProcessing(true);
  };

  return (
    <MobileShell>
      <ScreenHeader title="Enter PIN" />
      <div className="relative flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-4">
        <div className="text-center">
          <p className="text-sm text-[#666d80]">
            Enter your 4-digit Vaultly PIN to authorize this payment.
          </p>
          <div className="mt-7 flex justify-center gap-4">
            {pin.map((d, i) => (
              <motion.div
                key={`${i}-${d ? "filled" : "empty"}`}
                initial={d ? { scale: 0.7 } : false}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 450, damping: 22 }}
                className={`flex size-14 items-center justify-center rounded-2xl border text-2xl font-bold transition-colors ${
                  d
                    ? "border-[#793de2] bg-[#793de2]/15 text-[#793de2] shadow-[0_0_16px_rgba(121,61,226,0.22)]"
                    : isDark
                      ? "border-[#383b4e] bg-[#252634]"
                      : "border-[#dfe1e7] bg-white"
                }`}
              >
                {d ? "•" : ""}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-2">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((k, idx) => (
              <motion.button
                key={idx}
                type="button"
                whileTap={{ scale: 0.9 }}
                disabled={k === "" || processing}
                onClick={() => (k === "⌫" ? popDigit() : k && pushDigit(k))}
                className={`flex h-12 items-center justify-center rounded-xl text-lg font-semibold ${
                  k === ""
                    ? "pointer-events-none opacity-0"
                    : isDark
                      ? "bg-[#252634] text-white"
                      : "bg-white text-black shadow-xs"
                }`}
              >
                {k}
              </motion.button>
            ))}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            disabled={!filled || processing}
            onClick={handleConfirm}
            className="flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#793de2] text-[16px] font-semibold text-white shadow-[0_8px_20px_rgba(121,61,226,0.3)] disabled:opacity-40"
          >
            {processing ? (
              <>
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                  className="size-4 rounded-full border-2 border-white/30 border-t-white"
                />
                <span>Sending Money...</span>
              </>
            ) : (
              <span>Authorize Payment</span>
            )}
          </motion.button>
        </div>

        {/* Animated Processing Overlay */}
        <AnimatePresence>
          {processing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/45 backdrop-blur-xs"
            >
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
                transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
                className="flex size-16 items-center justify-center rounded-2xl bg-[#793de2] text-white shadow-2xl"
              >
                <Send className="size-7" />
              </motion.div>
              <p className="mt-3 text-sm font-semibold text-white">Processing Transfer...</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Popup Transfer Successful Modal with Particle Burst */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 p-5 backdrop-blur-xs"
            >
              <motion.div
                initial={{ scale: 0.82, opacity: 0, y: 24 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className={`relative w-full overflow-hidden rounded-3xl p-6 text-center shadow-2xl ${
                  isDark ? "bg-[#252634] text-white" : "bg-white text-black"
                }`}
              >
                {/* Celebratory particle burst */}
                <div className="pointer-events-none relative mx-auto flex size-20 items-center justify-center">
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
                    const rad = (deg * Math.PI) / 180;
                    const tx = Math.cos(rad) * 44;
                    const ty = Math.sin(rad) * 44;
                    return (
                      <motion.span
                        key={deg}
                        initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                        animate={{ x: tx, y: ty, scale: [0, 1.2, 0], opacity: [1, 1, 0] }}
                        transition={{ duration: 0.85, delay: 0.1 + idx * 0.02, ease: "easeOut" }}
                        className={`absolute size-2 rounded-full ${
                          idx % 2 === 0 ? "bg-[#793de2]" : "bg-[#40c4aa]"
                        }`}
                      />
                    );
                  })}

                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 380, damping: 18, delay: 0.05 }}
                    className="flex size-16 items-center justify-center rounded-full bg-[#40c4aa]/15 text-[#40c4aa]"
                  >
                    <svg viewBox="0 0 24 24" className="size-9 fill-none stroke-current" strokeWidth={2.5}>
                      <motion.path
                        d="M5 13l4 4L19 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.45, delay: 0.18, ease: "easeOut" }}
                      />
                    </svg>
                  </motion.div>
                </div>

                <h3 className="mt-3 text-xl font-semibold">Transfer Successful!</h3>
                <p className="mt-1 text-xs text-[#666d80]">
                  Sent{" "}
                  <strong className="text-[#793de2]">
                    <AnimatedCounter value={doneAmount} duration={0.6} />
                  </strong>{" "}
                  to <strong>{doneName}</strong>
                </p>

                <div className="mt-6 flex flex-col gap-2.5">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate("transfer-receipt")}
                    className="h-12 w-full rounded-xl bg-[#793de2] text-sm font-semibold text-white shadow-md shadow-[#793de2]/30"
                  >
                    View Receipt
                  </motion.button>
                  <button
                    type="button"
                    onClick={() => jumpTo("home")}
                    className={`h-11 w-full rounded-xl text-sm font-semibold ${
                      isDark ? "bg-[#1a1b25] text-white/80" : "bg-[#eceff3] text-[#272835]"
                    }`}
                  >
                    Back to Home
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MobileShell>
  );
}

export function TransferReceiptScreen() {
  const { theme, lastReceipt, jumpTo, showToast } = useApp();
  const isDark = theme === "dark";

  if (!lastReceipt) return null;

  return (
    <MobileShell>
      <ScreenHeader
        title="Payment Receipt"
        rightSlot={
          <button
            type="button"
            onClick={() => showToast("Receipt link copied")}
            aria-label="Share receipt"
            className={`flex size-10 items-center justify-center rounded-full border ${
              isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
            }`}
          >
            <Share2 className="size-4" />
          </button>
        }
      />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={`rounded-3xl border p-6 ${
            isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white shadow-sm"
          }`}
        >
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="flex size-14 items-center justify-center rounded-full bg-[#40c4aa]/15 text-[#40c4aa]"
            >
              <CheckCircle2 className="size-8" />
            </motion.div>
            <span className="mt-3 rounded-full bg-[#40c4aa]/15 px-3 py-1 text-[11px] font-semibold text-[#40c4aa]">
              Completed
            </span>
            <div className="mt-3 text-3xl font-semibold">
              <AnimatedCounter value={lastReceipt.amount} duration={0.55} />
            </div>
            <p className="mt-1 text-xs text-[#666d80]">{lastReceipt.date}</p>
          </div>

          <div className={`my-5 border-t border-dashed ${isDark ? "border-[#383b4e]" : "border-[#dfe1e7]"}`} />

          <div className="space-y-3 text-xs">
            <div className="flex justify-between">
              <span className="text-[#666d80]">Counterparty</span>
              <span className="font-semibold">{lastReceipt.counterparty || lastReceipt.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#666d80]">Category</span>
              <span className="font-semibold">{lastReceipt.category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#666d80]">Reference ID</span>
              <span className="font-mono font-semibold">{lastReceipt.referenceId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#666d80]">Fee</span>
              <span className="font-semibold text-[#40c4aa]">$0.00</span>
            </div>
          </div>
        </motion.div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => jumpTo("home")}
          className="flex h-[52px] w-full items-center justify-center rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Done
        </motion.button>
      </div>
    </MobileShell>
  );
}

export function RequestMoneyScreen() {
  const {
    theme,
    selectedRecipient,
    navigate,
    setPendingTransfer,
    executeRequest,
    cards,
  } = useApp();
  const [amount, setAmount] = useState("150");
  const [note, setNote] = useState("Project milestone split");
  const [showSuccess, setShowSuccess] = useState(false);
  const isDark = theme === "dark";

  const handleRequest = () => {
    const val = Math.max(0, Number(amount) || 0);
    if (!val) return;
    setPendingTransfer({
      recipient: selectedRecipient,
      amount: val,
      note,
      cardId: cards[0].id,
      kind: "request",
    });
    executeRequest();
    setShowSuccess(true);
  };

  return (
    <MobileShell>
      <ScreenHeader title="Request Money" />
      <div className="relative flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6">
        <div className="flex flex-col gap-5">
          <button
            type="button"
            onClick={() => navigate("recipients")}
            className={`flex items-center justify-between rounded-2xl border p-3.5 text-left ${
              isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <img
                src={selectedRecipient.avatar}
                alt={selectedRecipient.name}
                className="size-11 rounded-full object-cover"
              />
              <div>
                <div className="text-sm font-semibold">{selectedRecipient.name}</div>
                <div className="text-xs text-[#666d80]">{selectedRecipient.handle}</div>
              </div>
            </div>
            <ChevronRight className="size-4 text-[#666d80]" />
          </button>

          <div
            className={`rounded-2xl border p-5 text-center ${
              isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white"
            }`}
          >
            <p className="text-xs text-[#666d80]">Request Amount</p>
            <div className="mt-2 flex items-center justify-center gap-1">
              <span className="text-2xl font-semibold text-[#40c4aa]">$</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-32 bg-transparent text-center text-4xl font-semibold tabular-nums outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#666d80]">Note</label>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className={`h-[46px] w-full rounded-xl border px-4 text-sm outline-none ${
                isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
              }`}
            />
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={handleRequest}
          className="flex h-[52px] w-full items-center justify-center rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Send Request
        </motion.button>

        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 p-5 backdrop-blur-xs"
            >
              <motion.div
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`w-full rounded-3xl p-6 text-center shadow-2xl ${
                  isDark ? "bg-[#252634] text-white" : "bg-white text-black"
                }`}
              >
                <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#40c4aa]/15 text-[#40c4aa]">
                  <CheckCircle2 className="size-9" />
                </div>
                <h3 className="mt-4 text-xl font-semibold">Request Sent!</h3>
                <p className="mt-1 text-xs text-[#666d80]">
                  Requested <strong>${Number(amount).toFixed(2)}</strong> from{" "}
                  <strong>{selectedRecipient.name}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => navigate("request-receipt")}
                  className="mt-6 h-12 w-full rounded-xl bg-[#793de2] text-sm font-semibold text-white"
                >
                  View Request Detail
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MobileShell>
  );
}

export function RequestReceiptScreen() {
  const { theme, selectedInOut, jumpTo } = useApp();
  const isDark = theme === "dark";

  return (
    <MobileShell>
      <ScreenHeader title="Detail Request" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6">
        <div
          className={`rounded-3xl border p-6 ${
            isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white"
          }`}
        >
          <div className="flex flex-col items-center text-center">
            {selectedInOut && (
              <img
                src={selectedInOut.avatar}
                alt={selectedInOut.name}
                className="size-16 rounded-full object-cover"
              />
            )}
            <h3 className="mt-3 text-base font-semibold">
              {selectedInOut?.name ?? "Maya Lin"}
            </h3>
            <span className="mt-1 rounded-full bg-amber-500/15 px-3 py-0.5 text-[11px] font-semibold text-amber-500">
              {selectedInOut?.status ?? "Pending"}
            </span>
            <div className="mt-4 text-3xl font-semibold text-[#793de2] tabular-nums">
              ${(selectedInOut?.amount ?? 150).toFixed(2)}
            </div>
            <p className="mt-2 text-xs text-[#666d80]">{selectedInOut?.note}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => jumpTo("home")}
          className="h-[52px] w-full rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Back to Home
        </button>
      </div>
    </MobileShell>
  );
}

export function InOutPaymentScreen() {
  const { theme, inOutItems, setSelectedInOut, navigate } = useApp();
  const [tab, setTab] = useState<"in" | "request">("in");
  const isDark = theme === "dark";

  const filtered = inOutItems.filter((i) => i.kind === tab);

  return (
    <MobileShell>
      <ScreenHeader title="In & Out Payment" />
      <div className="flex flex-col gap-4 px-5 pb-8">
        <div className={`grid grid-cols-2 rounded-xl p-1 ${isDark ? "bg-[#252634]" : "bg-[#eceff3]"}`}>
          <button
            type="button"
            onClick={() => setTab("in")}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              tab === "in" ? "bg-[#793de2] text-white" : "text-[#666d80]"
            }`}
          >
            Income In
          </button>
          <button
            type="button"
            onClick={() => setTab("request")}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              tab === "request" ? "bg-[#793de2] text-white" : "text-[#666d80]"
            }`}
          >
            Requests Out
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedInOut(item);
                navigate("in-out-detail");
              }}
              className={`flex items-center justify-between rounded-2xl p-3.5 text-left ${
                isDark ? "bg-[#252634]" : "bg-white shadow-xs"
              }`}
            >
              <div className="flex items-center gap-3">
                <img src={item.avatar} alt={item.name} className="size-11 rounded-full object-cover" />
                <div>
                  <div className="text-sm font-semibold">{item.name}</div>
                  <div className="text-xs text-[#666d80]">{item.note}</div>
                </div>
              </div>
              <div className="text-right">
                <div
                  className={`flex items-center justify-end gap-1 text-sm font-semibold tabular-nums ${
                    item.kind === "in" ? "text-[#40c4aa]" : "text-[#793de2]"
                  }`}
                >
                  {item.kind === "in" ? (
                    <ArrowDownLeft className="size-3.5" />
                  ) : (
                    <ArrowUpRight className="size-3.5" />
                  )}
                  <AnimatedCounter value={item.amount} duration={0.4} />
                </div>
                <div className="text-[11px] text-[#666d80]">{item.status}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </MobileShell>
  );
}

export function InOutDetailScreen() {
  const { theme, selectedInOut, showToast, jumpTo } = useApp();
  const isDark = theme === "dark";

  return (
    <MobileShell>
      <ScreenHeader title="Payment Detail" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6">
        <div
          className={`rounded-3xl border p-6 text-center ${
            isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white"
          }`}
        >
          {selectedInOut && (
            <img
              src={selectedInOut.avatar}
              alt={selectedInOut.name}
              className="mx-auto size-16 rounded-full object-cover"
            />
          )}
          <h3 className="mt-3 text-lg font-semibold">{selectedInOut?.name}</h3>
          <p className="text-xs text-[#666d80]">{selectedInOut?.date}</p>
          <div className="mt-4 text-3xl font-semibold text-[#793de2] tabular-nums">
            ${(selectedInOut?.amount ?? 0).toFixed(2)}
          </div>
          <p className="mt-2 text-xs text-[#666d80]">{selectedInOut?.note}</p>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => {
              showToast("Payment reminder sent");
              jumpTo("home");
            }}
            className="h-[52px] w-full rounded-xl bg-[#793de2] text-[15px] font-semibold text-white"
          >
            Send Reminder
          </button>
        </div>
      </div>
    </MobileShell>
  );
}

export function PayBillScreen() {
  const { theme, cards, setPendingBill, navigate } = useApp();
  const [customerId, setCustomerId] = useState("ELC-8840-2910");
  const [amount, setAmount] = useState("142.50");
  const isDark = theme === "dark";

  return (
    <MobileShell>
      <ScreenHeader title="Pay Electricity Bill" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6">
        <div className="flex flex-col gap-4">
          <div
            className={`flex items-center gap-3 rounded-2xl border p-4 ${
              isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white"
            }`}
          >
            <div className="flex size-12 items-center justify-center rounded-xl bg-amber-400/20 text-amber-500">
              <Zap className="size-6" />
            </div>
            <div>
              <div className="text-sm font-semibold">Pacific Power Co.</div>
              <div className="text-xs text-[#666d80]">Monthly Utility Billing</div>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#666d80]">
              Customer Meter ID
            </label>
            <input
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              className={`h-[48px] w-full rounded-xl border px-4 text-sm outline-none ${
                isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
              }`}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#666d80]">Bill Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={`h-[48px] w-full rounded-xl border px-4 text-lg font-semibold tabular-nums outline-none ${
                isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
              }`}
            />
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            setPendingBill({
              provider: "Pacific Power Co.",
              customerId,
              amount: Number(amount) || 142.5,
              cardId: cards[0].id,
              serviceName: "Electricity Bill",
            });
            navigate("pay-bill-confirm");
          }}
          className="h-[52px] w-full rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Review Bill
        </motion.button>
      </div>
    </MobileShell>
  );
}

export function PayBillConfirmScreen() {
  const { theme, pendingBill, navigate } = useApp();
  const isDark = theme === "dark";

  const bill = pendingBill ?? {
    provider: "Pacific Power Co.",
    customerId: "ELC-8840-2910",
    amount: 142.5,
    cardId: "card-m",
    serviceName: "Electricity Bill",
  };

  return (
    <MobileShell>
      <ScreenHeader title="Confirm Bill Payment" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6">
        <div
          className={`flex flex-col gap-3 rounded-3xl border p-5 text-sm ${
            isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white"
          }`}
        >
          <div className="mb-2 text-center">
            <p className="text-xs text-[#666d80]">{bill.provider}</p>
            <div className="mt-1 text-3xl font-semibold text-[#793de2] tabular-nums">
              ${bill.amount.toFixed(2)}
            </div>
          </div>
          <div className="flex justify-between">
            <span className="text-[#666d80]">Meter ID</span>
            <span className="font-mono font-semibold">{bill.customerId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#666d80]">Admin Fee</span>
            <span className="font-semibold text-[#40c4aa]">Free</span>
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("transfer-pin")}
          className="h-[52px] w-full rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Pay Bill with PIN
        </motion.button>
      </div>
    </MobileShell>
  );
}
