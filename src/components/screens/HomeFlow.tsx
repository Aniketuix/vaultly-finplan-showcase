"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownUp,
  Bell,
  Car,
  ChevronRight,
  CreditCard,
  Droplets,
  Eye,
  EyeOff,
  Gamepad2,
  HeartHandshake,
  LayoutGrid,
  Percent,
  Phone,
  Plus,
  Search,
  ShieldPlus,
  ShoppingBag,
  ShoppingCart,
  TrendingUp,
  Tv,
  Wallet,
  Wifi,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { MobileShell, ScreenHeader } from "@/components/ui/MobileShell";
import { TransactionIcon } from "@/components/ui/TransactionIcon";

export function HomeScreen() {
  const {
    theme,
    user,
    totalBalance,
    balanceVisible,
    setBalanceVisible,
    cards,
    recipients,
    transactions,
    navigate,
    setSelectedRecipient,
    setLastReceipt,
  } = useApp();

  const isDark = theme === "dark";
  const primaryCard = cards[0];

  return (
    <MobileShell activeTab="home">
      <div className="flex flex-col gap-5 px-5 pb-28 pt-2">
        {/* Top Appbar */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="relative size-[48px] shrink-0 overflow-hidden rounded-full ring-2 ring-[#793de2]/25">
              <img src={user.avatar} alt={user.name} className="size-full object-cover" />
            </div>
            <div>
              <p className="text-[13px] text-[#666d80]">Good Morning 👋</p>
              <p
                className={`text-[17px] font-semibold tracking-tight ${
                  isDark ? "text-white" : "text-black"
                }`}
              >
                {user.name}
              </p>
            </div>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => navigate("notifications")}
            aria-label="Notifications"
            className={`relative flex size-11 items-center justify-center rounded-full border transition ${
              isDark
                ? "border-[#383b4e] bg-[#252634] text-white"
                : "border-[#dfe1e7] bg-white text-black shadow-xs"
            }`}
          >
            <Bell className="size-5" />
            <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-[#df1c41] ring-2 ring-white dark:ring-[#252634]" />
          </motion.button>
        </motion.div>

        {/* Notched Total Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="relative h-[176px] w-full"
        >
          {/* Tilted subtle cards underneath */}
          <div
            className="absolute inset-x-4 bottom-0 h-24 -rotate-2 rounded-xl opacity-30"
            style={{
              background: "linear-gradient(48deg, #8b45f5 2%, #5824ad 45%, #793de2 98%)",
            }}
          />
          <div
            className="absolute inset-x-4 bottom-0 h-24 rotate-2 rounded-xl opacity-25"
            style={{
              background: "linear-gradient(48deg, #8b45f5 2%, #5824ad 45%, #793de2 98%)",
            }}
          />

          {/* Main Card with notched top-right */}
          <div className="relative h-[162px] w-full overflow-hidden rounded-[20px] p-5 text-white shadow-[0_18px_35px_-10px_rgba(121,61,226,0.55)]">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(125deg, #8b45f5 0%, #6d28d9 48%, #4c1d95 100%)",
              }}
            />
            {/* Decorative soft orb */}
            <div className="pointer-events-none absolute -left-10 -top-12 size-44 rounded-full bg-white/10 blur-2xl" />

            {/* Top-right notched cutout illusion */}
            <div
              className={`absolute right-0 top-0 h-[50px] w-[52px] rounded-bl-[24px] ${
                isDark ? "bg-[#1a1b25]" : "bg-[#f8f6fc]"
              }`}
            />

            {/* Eye toggle button nestled in the notch */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setBalanceVisible(!balanceVisible)}
              aria-label="Toggle balance visibility"
              className={`absolute right-0 top-0 z-10 flex size-10 items-center justify-center rounded-full shadow-md transition ${
                isDark ? "bg-[#eceff3] text-[#272835]" : "bg-[#272835] text-white"
              }`}
            >
              {balanceVisible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </motion.button>

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <p className="text-[13px] text-white/80">Total Balance</p>
                <div className="mt-0.5 flex items-baseline gap-2 whitespace-nowrap">
                  <AnimatedCounter
                    value={totalBalance}
                    hidden={!balanceVisible}
                    className="text-[24px] font-semibold tracking-tight text-white"
                  />
                  <span className="text-[11px] font-medium text-white/85">
                    <strong className="font-semibold text-[#40c4aa]">+3.70%</strong> from last month
                  </span>
                </div>
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[11px] text-white/70">Number</p>
                  <p className="text-[15px] font-semibold tracking-wider text-white">
                    {balanceVisible ? `**** **** **** ${primaryCard?.last4 ?? "9867"}` : "**** **** **** ****"}
                  </p>
                </div>
                <div className="flex size-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                  <img src="/assets/figma/a3c86bb1bd3b7d0f.svg" alt="Wallet" className="size-5" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="grid grid-cols-4 gap-3"
        >
          {[
            { label: "Send", icon: CreditCard, action: () => navigate("transfer") },
            { label: "Receive", icon: Wallet, action: () => navigate("request-money") },
            { label: "In & Out", icon: ArrowDownUp, action: () => navigate("in-out-payment") },
            { label: "More", icon: LayoutGrid, action: () => navigate("all-services") },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.label}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={item.action}
                className="flex flex-col items-center gap-2"
              >
                <div
                  className={`flex size-[54px] items-center justify-center rounded-2xl transition ${
                    isDark
                      ? "bg-[#252634] text-white hover:bg-[#2e3042]"
                      : "bg-[#eceff3] text-[#272835] hover:bg-[#e1e5eb]"
                  }`}
                >
                  <Icon className="size-5" strokeWidth={2} />
                </div>
                <span className="text-[12px] font-medium text-[#666d80]">{item.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Quick Transfers */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className={`text-[16px] font-semibold ${isDark ? "text-white" : "text-black"}`}>
              Quick Transfers
            </h2>
            <button
              type="button"
              onClick={() => navigate("recipients")}
              className="flex items-center gap-0.5 text-xs font-semibold text-[#793de2]"
            >
              <span>See All</span>
              <ChevronRight className="size-3.5" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-1.5 pb-1">
            {recipients.slice(0, 5).map((rec) => (
              <motion.button
                key={rec.id}
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  setSelectedRecipient(rec);
                  navigate("transfer");
                }}
                className="group flex shrink-0 flex-col items-center gap-1"
              >
                <div className="relative size-12">
                  <img
                    src={rec.avatar}
                    alt={rec.name}
                    className={`size-12 rounded-full border-2 object-cover transition group-hover:border-[#793de2] ${
                      isDark ? "border-[#252634]" : "border-[#f8f6fc]"
                    }`}
                  />
                  {rec.online && (
                    <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-[#f8f6fc] bg-[#40c4aa] dark:border-[#1a1b25]" />
                  )}
                </div>
              </motion.button>
            ))}

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => navigate("add-recipient")}
              aria-label="Add recipient"
              className={`flex size-12 shrink-0 items-center justify-center rounded-full border transition ${
                isDark
                  ? "border-[#383b4e] bg-[#252634] text-white hover:border-[#793de2]"
                  : "border-[#dfe1e7] bg-white text-black hover:border-[#793de2]"
              }`}
            >
              <Plus className="size-5" />
            </motion.button>
          </div>
        </motion.section>

        {/* Recent Transactions */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className={`text-[16px] font-semibold ${isDark ? "text-white" : "text-black"}`}>
              Recent Transactions
            </h2>
            <button
              type="button"
              onClick={() => navigate("all-transactions")}
              className="flex items-center gap-0.5 text-xs font-semibold text-[#793de2]"
            >
              <span>See All</span>
              <ChevronRight className="size-3.5" />
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {transactions.slice(0, 3).map((tx) => (
              <motion.button
                key={tx.id}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setLastReceipt(tx);
                  navigate("transfer-receipt");
                }}
                className={`flex items-center justify-between rounded-2xl p-3 text-left transition ${
                  isDark ? "bg-[#252634]/75 hover:bg-[#252634]" : "bg-white hover:bg-white/80 shadow-xs"
                }`}
              >
                <div className="flex items-center gap-3">
                  <TransactionIcon iconType={tx.iconType} isDark={isDark} />
                  <div>
                    <div
                      className={`text-[15px] font-semibold ${
                        isDark ? "text-white" : "text-black"
                      }`}
                    >
                      {tx.title}
                    </div>
                    <div className="text-[12px] text-[#666d80]">{tx.timeAgo}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`text-[15px] font-semibold tabular-nums ${
                      tx.type === "income" ? "text-[#40c4aa]" : "text-[#df1c41]"
                    }`}
                  >
                    ${tx.amount.toFixed(2)}
                  </div>
                  <div className="text-[11px] text-[#666d80]">{tx.subtitle}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.section>
      </div>
    </MobileShell>
  );
}

export function AllServicesScreen() {
  const { navigate, theme, showToast } = useApp();
  const [search, setSearch] = useState("");
  const isDark = theme === "dark";

  const services = [
    { name: "Transfer", icon: CreditCard, color: "text-[#793de2]", target: "transfer" as const },
    { name: "Receive", icon: Wallet, color: "text-[#40c4aa]", target: "request-money" as const },
    { name: "In & Out", icon: ArrowDownUp, color: "text-blue-500", target: "in-out-payment" as const },
    { name: "Electricity", icon: Zap, color: "text-amber-500", target: "pay-bill" as const },
    { name: "Internet", icon: Wifi, color: "text-sky-500", target: "pay-bill" as const },
    { name: "Water Bill", icon: Droplets, color: "text-cyan-500", target: "pay-bill" as const },
    { name: "Gaming", icon: Gamepad2, color: "text-pink-500", target: "pay-bill" as const },
    { name: "Streaming", icon: Tv, color: "text-red-500", target: "pay-bill" as const },
    { name: "Shopping", icon: ShoppingCart, color: "text-orange-500", target: "pay-bill" as const },
    { name: "Insurance", icon: ShieldPlus, color: "text-emerald-500", target: "pay-bill" as const },
    { name: "Transport", icon: Car, color: "text-indigo-500", target: "pay-bill" as const },
    { name: "Mobile Topup", icon: Phone, color: "text-violet-500", target: "pay-bill" as const },
    { name: "Retail", icon: ShoppingBag, color: "text-rose-500", target: "pay-bill" as const },
    { name: "Invest", icon: TrendingUp, color: "text-teal-500", target: "activity" as const },
    { name: "Vouchers", icon: Percent, color: "text-fuchsia-500", target: "pay-bill" as const },
    { name: "Charity", icon: HeartHandshake, color: "text-amber-600", target: "pay-bill" as const },
  ];

  const filtered = services.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MobileShell>
      <ScreenHeader title="All Services" />
      <div className="flex flex-col gap-5 px-5 pb-8">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#666d80]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search service or bill..."
            className={`h-[46px] w-full rounded-xl border pl-10 pr-4 text-sm outline-none focus:border-[#793de2] ${
              isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
            }`}
          />
        </div>

        <div className="grid grid-cols-4 gap-x-3 gap-y-5">
          {filtered.map((s) => {
            const Icon = s.icon;
            return (
              <motion.button
                key={s.name}
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  if (s.target === "pay-bill") {
                    showToast(`${s.name} selected`);
                  }
                  navigate(s.target);
                }}
                className="flex flex-col items-center gap-2"
              >
                <div
                  className={`flex size-14 items-center justify-center rounded-2xl ${
                    isDark ? "bg-[#252634]" : "bg-white shadow-xs"
                  }`}
                >
                  <Icon className={`size-5 ${s.color}`} />
                </div>
                <span className="text-center text-[11px] font-medium text-[#666d80]">
                  {s.name}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </MobileShell>
  );
}

export function NotificationsScreen() {
  const { theme, showToast } = useApp();
  const [readAll, setReadAll] = useState(false);
  const isDark = theme === "dark";

  const groups = [
    {
      label: "Today",
      items: [
        {
          id: "n1",
          title: "Money Received from Maya Lin",
          desc: "+$112.00 deposited to your M-Card",
          time: "2h ago",
          unread: !readAll,
        },
        {
          id: "n2",
          title: "Dribbble Subscription Paid",
          desc: "$8.00 auto-renewed successfully",
          time: "7h ago",
          unread: !readAll,
        },
      ],
    },
    {
      label: "Yesterday",
      items: [
        {
          id: "n3",
          title: "Security Alert: Face ID Enabled",
          desc: "Biometric login is active on this device",
          time: "1d ago",
          unread: false,
        },
        {
          id: "n4",
          title: "Monthly Spending Report Ready",
          desc: "You spent 12% less than last month",
          time: "1d ago",
          unread: false,
        },
      ],
    },
  ];

  return (
    <MobileShell>
      <ScreenHeader
        title="Notifications"
        rightSlot={
          <button
            type="button"
            onClick={() => {
              setReadAll(true);
              showToast("All notifications marked read");
            }}
            className="text-xs font-semibold text-[#793de2] whitespace-nowrap"
          >
            Read all
          </button>
        }
      />
      <div className="flex flex-col gap-5 px-5 pb-8">
        {groups.map((g) => (
          <div key={g.label} className="flex flex-col gap-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#666d80]">
              {g.label}
            </h3>
            {g.items.map((item) => (
              <div
                key={item.id}
                className={`flex items-start gap-3 rounded-2xl border p-3.5 transition ${
                  item.unread
                    ? "border-[#793de2]/40 bg-[#793de2]/10"
                    : isDark
                      ? "border-[#383b4e] bg-[#252634]"
                      : "border-[#dfe1e7] bg-white"
                }`}
              >
                <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#793de2]/15 text-[#793de2]">
                  <Bell className="size-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm font-semibold ${isDark ? "text-white" : "text-black"}`}
                    >
                      {item.title}
                    </span>
                    {item.unread && <span className="size-2 shrink-0 rounded-full bg-[#793de2]" />}
                  </div>
                  <p className="mt-0.5 text-xs text-[#666d80]">{item.desc}</p>
                  <p className="mt-1 text-[11px] text-[#666d80]/80">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </MobileShell>
  );
}
