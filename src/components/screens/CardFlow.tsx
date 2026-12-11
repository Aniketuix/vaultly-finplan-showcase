"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  Lock,
  PlusCircle,
  Settings,
  Sliders,
  Snowflake,
  Wifi,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { MobileShell, ScreenHeader } from "@/components/ui/MobileShell";
import { BankCard } from "@/types/app";

function CardGradientBg(gradient: BankCard["gradient"]) {
  if (gradient === "gold") {
    return "linear-gradient(135deg, #ffe885 0%, #ffd24a 52%, #ffb824 100%)";
  }
  if (gradient === "obsidian") {
    return "linear-gradient(135deg, #2b2d42 0%, #171825 55%, #0f101a 100%)";
  }
  if (gradient === "emerald") {
    return "linear-gradient(135deg, #0d9488 0%, #0f766e 55%, #115e59 100%)";
  }
  return "linear-gradient(135deg, #8b45f5 0%, #5824ad 55%, #793de2 100%)";
}

export function MyCardScreen() {
  const { theme, totalBalance, user, cards, setSelectedCardId, navigate } = useApp();
  const isDark = theme === "dark";

  return (
    <MobileShell activeTab="card">
      <div className="flex flex-col gap-5 px-5 pb-28 pt-2">
        <h1
          className={`text-center text-[22px] font-semibold tracking-tight ${
            isDark ? "text-white" : "text-black"
          }`}
        >
          My Card
        </h1>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] text-[#666d80]">My Balance</p>
            <AnimatedCounter
              value={totalBalance}
              className={`text-[24px] font-semibold tracking-tight ${
                isDark ? "text-white" : "text-black"
              }`}
            />
          </div>
          <span className={`text-[18px] font-semibold ${isDark ? "text-white" : "text-black"}`}>
            {user.name}
          </span>
        </div>

        <div className="flex flex-col gap-5">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="flex flex-col gap-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[17px] font-semibold ${
                      isDark ? "text-white" : "text-black"
                    }`}
                  >
                    {card.name}
                  </span>
                  {card.frozen && (
                    <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-400">
                      Frozen
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedCardId(card.id);
                    navigate("card-detail");
                  }}
                  className="flex items-center gap-0.5 text-xs font-semibold text-[#793de2]"
                >
                  <span>See Detail</span>
                  <ChevronRight className="size-3.5" />
                </button>
              </div>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => {
                  setSelectedCardId(card.id);
                  navigate("card-detail");
                }}
                style={{ background: CardGradientBg(card.gradient) }}
                className={`relative h-[162px] w-full overflow-hidden rounded-[20px] p-5 text-left shadow-[0_16px_32px_-12px_rgba(121,61,226,0.4)] ${
                  card.gradient === "gold" ? "text-[#1a1b25]" : "text-white"
                }`}
              >
                <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-white/15 blur-xl" />

                <div className="flex items-start justify-between">
                  <div>
                    <p className={`text-xs ${card.gradient === "gold" ? "text-[#272835]/75" : "text-white/75"}`}>
                      Total Balance
                    </p>
                    <AnimatedCounter
                      value={card.balance}
                      className={`text-[22px] font-semibold ${card.gradient === "gold" ? "text-[#1a1b25]" : "text-white"}`}
                    />
                  </div>
                  <div className="rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold tracking-wider text-[#1a1b25] shadow-xs">
                    {card.type}
                  </div>
                </div>

                <div className="mt-7 flex items-end justify-between">
                  <div>
                    <p className={`text-[11px] ${card.gradient === "gold" ? "text-[#272835]/70" : "text-white/70"}`}>
                      Number
                    </p>
                    <p className="text-sm font-semibold tracking-widest">
                      •••• •••• •••• {card.last4}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`text-[11px] ${card.gradient === "gold" ? "text-[#272835]/70" : "text-white/70"}`}>
                      Exp Date
                    </p>
                    <p className="text-xs font-semibold">{card.expiry}</p>
                  </div>
                </div>
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("card-create")}
          className="flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#793de2] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(121,61,226,0.3)] transition hover:bg-[#6b32cf]"
        >
          <PlusCircle className="size-4" />
          <span>Add New Card</span>
        </motion.button>
      </div>
    </MobileShell>
  );
}

export function CardDetailScreen() {
  const { theme, cards, selectedCardId, updateCard, navigate, showToast } = useApp();
  const [revealNumber, setRevealNumber] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const isDark = theme === "dark";

  const card = cards.find((c) => c.id === selectedCardId) ?? cards[0];

  return (
    <MobileShell>
      <ScreenHeader
        title="Detail Card"
        rightSlot={
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label="Card settings"
            className={`flex size-10 items-center justify-center rounded-full border ${
              isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
            }`}
          >
            <Settings className="size-4" />
          </button>
        }
      />

      <div className="relative flex h-[calc(100%-60px)] flex-col gap-5 px-5 pb-8">
        {/* Card Hero */}
        <div
          style={{ background: CardGradientBg(card.gradient) }}
          className={`relative h-[168px] w-full overflow-hidden rounded-[20px] p-5 shadow-xl ${
            card.gradient === "gold" ? "text-[#1a1b25]" : "text-white"
          }`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-xs ${card.gradient === "gold" ? "text-[#272835]/75" : "text-white/75"}`}>
                {card.name}
              </p>
              <AnimatedCounter value={card.balance} className="text-[24px] font-semibold" />
            </div>
            <button
              type="button"
              onClick={() => setRevealNumber((v) => !v)}
              className={`flex size-8 items-center justify-center rounded-full ${
                card.gradient === "gold" ? "bg-black/10" : "bg-white/15"
              }`}
            >
              {revealNumber ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>

          <div className="mt-7 flex items-end justify-between">
            <div>
              <p className={`text-[11px] ${card.gradient === "gold" ? "text-[#272835]/70" : "text-white/70"}`}>
                Number
              </p>
              <p className="font-mono text-sm font-semibold tracking-wider">
                {revealNumber ? card.fullNumber : `**** **** **** ${card.last4}`}
              </p>
            </div>
            <div className="flex gap-4 text-right">
              <div>
                <p className={`text-[10px] ${card.gradient === "gold" ? "text-[#272835]/70" : "text-white/70"}`}>
                  EXP
                </p>
                <p className="text-xs font-semibold">{card.expiry}</p>
              </div>
              <div>
                <p className={`text-[10px] ${card.gradient === "gold" ? "text-[#272835]/70" : "text-white/70"}`}>
                  CVV
                </p>
                <p className="text-xs font-semibold">{revealNumber ? card.cvv : "•••"}</p>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            showToast("Card number copied");
          }}
          className={`flex h-12 items-center justify-center gap-2 rounded-xl border text-sm font-semibold ${
            isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
          }`}
        >
          <Copy className="size-4 text-[#793de2]" />
          <span>Copy Card Number</span>
        </button>

        {/* Action Rows */}
        <div
          className={`flex flex-col divide-y rounded-2xl border ${
            isDark
              ? "divide-[#383b4e] border-[#383b4e] bg-[#252634]"
              : "divide-[#dfe1e7] border-[#dfe1e7] bg-white"
          }`}
        >
          <button
            type="button"
            onClick={() => navigate("card-limit")}
            className="flex items-center justify-between p-4 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-[#793de2]/15 text-[#793de2]">
                <Sliders className="size-4" />
              </div>
              <div>
                <div className="text-sm font-semibold">Change Card Limit</div>
                <div className="text-xs text-[#666d80]">
                  Daily ${card.dailyLimit.toLocaleString()} · ATM ${card.withdrawLimit.toLocaleString()}
                </div>
              </div>
            </div>
            <ChevronRight className="size-4 text-[#666d80]" />
          </button>

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="flex items-center justify-between p-4 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-500">
                <Snowflake className="size-4" />
              </div>
              <div>
                <div className="text-sm font-semibold">Card Settings &amp; Freeze</div>
                <div className="text-xs text-[#666d80]">
                  {card.frozen ? "Card is frozen" : "Active · Contactless & Online enabled"}
                </div>
              </div>
            </div>
            <ChevronRight className="size-4 text-[#666d80]" />
          </button>
        </div>

        {/* Popup Setting Card Bottom Sheet */}
        <AnimatePresence>
          {settingsOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSettingsOpen(false)}
              className="absolute inset-0 z-40 flex items-end bg-black/55 backdrop-blur-xs"
            >
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 360, damping: 32 }}
                onClick={(e) => e.stopPropagation()}
                className={`w-full rounded-t-3xl p-5 shadow-2xl ${
                  isDark ? "bg-[#252634] text-white" : "bg-white text-black"
                }`}
              >
                <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#666d80]/40" />
                <h3 className="mb-4 text-base font-semibold">Card Settings</h3>

                <div className="space-y-4">
                  {[
                    {
                      key: "frozen" as const,
                      label: "Freeze Card",
                      icon: Snowflake,
                      val: card.frozen,
                    },
                    {
                      key: "contactless" as const,
                      label: "Contactless Payment",
                      icon: Wifi,
                      val: card.contactless,
                    },
                    {
                      key: "onlinePayment" as const,
                      label: "Online Transactions",
                      icon: Lock,
                      val: card.onlinePayment,
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.key} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Icon className="size-4 text-[#793de2]" />
                          <span className="text-sm font-medium">{item.label}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            updateCard(card.id, { [item.key]: !item.val });
                            showToast(`${item.label} ${!item.val ? "enabled" : "disabled"}`);
                          }}
                          className={`relative h-6 w-11 rounded-full transition-colors ${
                            item.val ? "bg-[#793de2]" : "bg-[#666d80]/40"
                          }`}
                        >
                          <span
                            className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform ${
                              item.val ? "left-[22px]" : "left-0.5"
                            }`}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MobileShell>
  );
}

export function CardLimitScreen() {
  const { theme, cards, selectedCardId, updateCard, goBack, showToast } = useApp();
  const card = cards.find((c) => c.id === selectedCardId) ?? cards[0];
  const [daily, setDaily] = useState(card.dailyLimit);
  const [withdraw, setWithdraw] = useState(card.withdrawLimit);
  const isDark = theme === "dark";

  return (
    <MobileShell>
      <ScreenHeader title="Change Card Limit" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6">
        <div className="flex flex-col gap-5">
          <div
            className={`rounded-2xl border p-4 ${
              isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">Daily Spending Limit</span>
              <span className="text-base font-bold text-[#793de2] tabular-nums">
                ${daily.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={500}
              max={15000}
              step={250}
              value={daily}
              onChange={(e) => setDaily(Number(e.target.value))}
              className="mt-4 w-full accent-[#793de2]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#666d80]">
              <span>$500</span>
              <span>$15,000</span>
            </div>
          </div>

          <div
            className={`rounded-2xl border p-4 ${
              isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">ATM Withdrawal Limit</span>
              <span className="text-base font-bold text-[#40c4aa] tabular-nums">
                ${withdraw.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={200}
              max={5000}
              step={100}
              value={withdraw}
              onChange={(e) => setWithdraw(Number(e.target.value))}
              className="mt-4 w-full accent-[#40c4aa]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#666d80]">
              <span>$200</span>
              <span>$5,000</span>
            </div>
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            updateCard(card.id, { dailyLimit: daily, withdrawLimit: withdraw });
            showToast("Card limits updated");
            goBack();
          }}
          className="h-[52px] w-full rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Save Changes
        </motion.button>
      </div>
    </MobileShell>
  );
}

export function CardCreateScreen() {
  const { theme, addCard, goBack, showToast } = useApp();
  const [name, setName] = useState("Travel Card");
  const [network, setNetwork] = useState<"VISA" | "Mastercard">("VISA");
  const [gradient, setGradient] = useState<BankCard["gradient"]>("emerald");
  const [balance, setBalance] = useState("1500");
  const isDark = theme === "dark";

  const handleCreate = () => {
    const last4 = String(Math.floor(1000 + Math.random() * 9000));
    addCard({
      name: name || "Virtual Card",
      type: network,
      last4,
      fullNumber: `4532 8810 2410 ${last4}`,
      expiry: "12/30",
      cvv: String(Math.floor(100 + Math.random() * 899)),
      balance: Math.max(0, Number(balance) || 0),
      gradient,
      frozen: false,
      contactless: true,
      onlinePayment: true,
      dailyLimit: 3000,
      withdrawLimit: 1000,
    });
    showToast("New virtual card created");
    goBack();
  };

  return (
    <MobileShell>
      <ScreenHeader title="Create New Card" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6">
        <div className="flex flex-col gap-4">
          {/* Live Card Preview */}
          <div
            style={{ background: CardGradientBg(gradient) }}
            className="h-[150px] rounded-[20px] p-5 text-white shadow-lg"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-white/75">{name || "Virtual Card"}</p>
                <p className="text-xl font-semibold tabular-nums">
                  ${(Number(balance) || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </p>
              </div>
              <span className="rounded-lg bg-white px-2 py-0.5 text-xs font-extrabold text-[#1a1b25]">
                {network}
              </span>
            </div>
            <p className="mt-8 font-mono text-sm tracking-widest text-white/90">
              •••• •••• •••• 2026
            </p>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#666d80]">Card Label</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`h-[46px] w-full rounded-xl border px-4 text-sm outline-none ${
                isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
              }`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#666d80]">Network</label>
              <select
                value={network}
                onChange={(e) => setNetwork(e.target.value as "VISA" | "Mastercard")}
                className={`h-[46px] w-full rounded-xl border px-3 text-sm outline-none ${
                  isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
                }`}
              >
                <option value="VISA">VISA</option>
                <option value="Mastercard">Mastercard</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#666d80]">Initial Balance</label>
              <input
                type="number"
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
                className={`h-[46px] w-full rounded-xl border px-3 text-sm outline-none ${
                  isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
                }`}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#666d80]">Card Theme</label>
            <div className="grid grid-cols-4 gap-2">
              {(["purple", "gold", "obsidian", "emerald"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGradient(g)}
                  style={{ background: CardGradientBg(g) }}
                  className={`h-10 rounded-xl text-xs font-semibold capitalize ${
                    g === "gold" ? "text-[#1a1b25]" : "text-white"
                  } ${
                    gradient === g ? "ring-2 ring-[#793de2] ring-offset-2" : "opacity-75"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={handleCreate}
          className="h-[52px] w-full rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Create Card
        </motion.button>
      </div>
    </MobileShell>
  );
}
