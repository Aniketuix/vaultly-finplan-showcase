"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart2,
  CreditCard,
  Fingerprint,
  Home,
  Layers,
  Moon,
  RotateCcw,
  ScanLine,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ScreenId } from "@/types/app";
import { AnimatedCounter } from "./AnimatedCounter";
import { IphoneFrame } from "./IphoneFrame";

interface FlowShortcut {
  id: string;
  step: string;
  label: string;
  target: ScreenId;
  matchScreens: ScreenId[];
  icon: typeof Home;
}

const FLOW_SHORTCUTS: FlowShortcut[] = [
  {
    id: "onboarding",
    step: "01",
    label: "Onboarding",
    target: "splash",
    matchScreens: ["splash", "onboarding-1", "onboarding-2", "onboarding-3"],
    icon: Sparkles,
  },
  {
    id: "auth",
    step: "02",
    label: "Auth & Reset",
    target: "auth",
    matchScreens: [
      "auth",
      "login-email",
      "login-phone",
      "register",
      "forgot-method",
      "forgot-code",
      "forgot-new-password",
      "forgot-success",
    ],
    icon: ShieldCheck,
  },
  {
    id: "kyc",
    step: "03",
    label: "KYC & Face ID",
    target: "kyc-verify",
    matchScreens: [
      "kyc-verify",
      "kyc-country",
      "kyc-scan-id",
      "kyc-fill-profile",
      "kyc-create-pin",
      "kyc-fingerprint",
      "kyc-face-intro",
      "kyc-face-scan",
      "kyc-face-success",
    ],
    icon: Fingerprint,
  },
  {
    id: "home",
    step: "04",
    label: "Home",
    target: "home",
    matchScreens: ["home", "all-services", "notifications"],
    icon: Home,
  },
  {
    id: "activity",
    step: "05",
    label: "Statistics",
    target: "activity",
    matchScreens: ["activity", "all-transactions"],
    icon: BarChart2,
  },
  {
    id: "payments",
    step: "06",
    label: "Send & Request",
    target: "transfer",
    matchScreens: [
      "transfer",
      "recipients",
      "add-recipient",
      "transfer-confirm",
      "transfer-pin",
      "transfer-receipt",
      "request-money",
      "request-receipt",
      "in-out-payment",
      "in-out-detail",
    ],
    icon: Send,
  },
  {
    id: "scan",
    step: "07",
    label: "Scan & Bills",
    target: "scan-qr",
    matchScreens: ["scan-qr", "pay-bill", "pay-bill-confirm"],
    icon: ScanLine,
  },
  {
    id: "cards",
    step: "08",
    label: "My Cards",
    target: "my-card",
    matchScreens: ["my-card", "card-detail", "card-limit", "card-create"],
    icon: CreditCard,
  },
  {
    id: "profile",
    step: "09",
    label: "Profile",
    target: "profile",
    matchScreens: [
      "profile",
      "edit-profile",
      "profile-notifications",
      "profile-security",
      "profile-contact",
    ],
    icon: User,
  },
];

export function PortfolioShowcase({ children }: { children: React.ReactNode }) {
  const { screen, jumpTo, theme, toggleTheme, resetDemo, totalBalance, transactions } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [phoneScale, setPhoneScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      if (window.innerWidth < 640) {
        setPhoneScale(1);
        return;
      }
      // Reserve space for desktop top header (~58px), bottom flow dock (~118px), and breathing padding (~32px)
      const availableH = window.innerHeight - 208;
      const availableW = window.innerWidth - 48;
      const scaleH = availableH / 848; // 848px iPhone 16/17 chassis height
      const scaleW = availableW / 411; // 411px iPhone 16/17 chassis width
      const next = Math.min(1, Math.max(0.56, Math.min(scaleH, scaleW)));
      setPhoneScale(Number(next.toFixed(3)));
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#0b0a12] text-white">
      {/* Subtle ambient background glow on desktop (1440x1080 showcase stage) */}
      <div className="pointer-events-none fixed inset-0 hidden sm:block overflow-hidden">
        <div className="absolute left-1/2 top-1/2 size-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#793de2]/18 blur-[150px]" />
        <div className="absolute -left-32 -top-32 size-[420px] rounded-full bg-[#8b45f5]/15 blur-[130px]" />
        <div className="absolute -right-24 bottom-0 size-[420px] rounded-full bg-[#40c4aa]/12 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* Desktop 1440px Showcase Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between sm:h-[100dvh] sm:max-h-[1080px] sm:my-auto">
        {/* Desktop Portfolio Header Bar */}
        <header className="hidden sm:flex shrink-0 items-center justify-between border-b border-white/10 bg-[#0b0a12]/65 px-6 py-2.5 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#8b45f5] to-[#5824ad] shadow-lg shadow-[#793de2]/30">
              <img src="/assets/figma/323d95c54d42e4e4.svg" alt="Vaultly" className="size-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold tracking-tight text-white">Vaultly</span>
                <span className="rounded-full bg-[#793de2]/20 px-2 py-0.5 text-[11px] font-medium text-[#c4b5fd] ring-1 ring-[#793de2]/40">
                  FinPlan · 1440×1080 Showcase
                </span>
              </div>
              <p className="text-[11px] text-white/50">
                Interactive Portfolio Prototype · End-to-End Fintech UI/UX
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="size-2 animate-pulse rounded-full bg-[#40c4aa]" />
                <span className="text-white/60">Balance:</span>
                <span className="font-semibold text-white">
                  <AnimatedCounter value={totalBalance} />
                </span>
              </div>
              <div className="h-3.5 w-px bg-white/15" />
              <div className="flex items-center gap-1.5">
                <span className="text-white/60">Txns:</span>
                <span className="font-semibold text-white tabular-nums">{transactions.length}</span>
              </div>
              <div className="h-3.5 w-px bg-white/15" />
              <div className="flex items-center gap-1.5">
                <span className="text-white/60">Screen:</span>
                <span className="font-mono text-[11px] font-semibold text-[#c4b5fd]">{screen}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/[0.12]"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="size-3.5 text-amber-300" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="size-3.5 text-[#c4b5fd]" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={resetDemo}
              className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/80 transition hover:bg-white/[0.12] hover:text-white"
            >
              <RotateCcw className="size-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </header>

        {/* Center: Perfectly Centered iPhone Device Frame (Auto-scaled cleanly to fit any height) */}
        <main className="relative flex flex-1 items-center justify-center overflow-hidden sm:px-6">
          {/* Mobile Full-bleed */}
          <div className="h-[100dvh] w-full sm:hidden">{children}</div>

          {/* Desktop Scaled iPhone 16/17 Frame */}
          <div
            className="hidden sm:flex items-center justify-center"
            style={{
              width: `${411 * phoneScale}px`,
              height: `${848 * phoneScale}px`,
            }}
          >
            <div
              style={{
                transform: `scale(${phoneScale})`,
                transformOrigin: "center center",
              }}
            >
              <IphoneFrame>{children}</IphoneFrame>
            </div>
          </div>
        </main>

        {/* Bottom Dock: Side Explorer & Quick Actions moved cleanly into the Bottom */}
        <footer className="hidden sm:flex shrink-0 flex-col items-center gap-2 border-t border-white/10 bg-[#0b0a12]/75 px-4 py-2.5 backdrop-blur-xl">
          <div className="flex w-full max-w-[1320px] flex-wrap items-center justify-center gap-1.5">
            {FLOW_SHORTCUTS.map((item) => {
              const Icon = item.icon;
              const active = item.matchScreens.includes(screen);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.target)}
                  className={`group flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "bg-[#793de2] text-white shadow-md shadow-[#793de2]/30"
                      : "border border-white/10 bg-white/[0.04] text-white/75 hover:bg-white/[0.1] hover:text-white"
                  }`}
                >
                  <Icon
                    className={`size-3.5 ${
                      active ? "text-white" : "text-[#c4b5fd] group-hover:text-white"
                    }`}
                  />
                  <span className="text-[10px] font-bold opacity-65">{item.step}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-white/55">
            <span>Quick Demos:</span>
            <button
              type="button"
              onClick={() => jumpTo("splash")}
              className="rounded-lg bg-white/[0.06] px-2.5 py-0.5 text-white/80 transition hover:bg-white/[0.14]"
            >
              Replay Splash
            </button>
            <button
              type="button"
              onClick={() => jumpTo("kyc-face-intro")}
              className="rounded-lg bg-white/[0.06] px-2.5 py-0.5 text-white/80 transition hover:bg-white/[0.14]"
            >
              Face ID Scan
            </button>
            <button
              type="button"
              onClick={() => jumpTo("activity")}
              className="rounded-lg bg-white/[0.06] px-2.5 py-0.5 text-white/80 transition hover:bg-white/[0.14]"
            >
              Live Spline Chart
            </button>
            <button
              type="button"
              onClick={() => jumpTo("card-limit")}
              className="rounded-lg bg-white/[0.06] px-2.5 py-0.5 text-white/80 transition hover:bg-white/[0.14]"
            >
              Card Limits
            </button>
          </div>
        </footer>
      </div>

      {/* Mobile-only Floating Showcase Switcher */}
      <div className="fixed right-3 top-11 z-50 sm:hidden">
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="flex items-center gap-1 rounded-full bg-[#793de2]/90 px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg backdrop-blur-md"
        >
          <Layers className="size-3" />
          <span>Flows</span>
        </button>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -6 }}
              className="mt-2 w-56 rounded-2xl border border-white/15 bg-[#1a1b25]/95 p-2 shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-1.5 flex items-center justify-between px-2 py-1">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex items-center gap-1 text-[11px] font-medium text-white/80"
                >
                  {theme === "dark" ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
                  <span>{theme === "dark" ? "Light" : "Dark"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetDemo();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-1 text-[11px] font-medium text-white/80"
                >
                  <RotateCcw className="size-3" />
                  <span>Reset</span>
                </button>
              </div>
              <div className="flex max-h-64 flex-col gap-1 overflow-y-auto">
                {FLOW_SHORTCUTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      jumpTo(item.target);
                      setMobileMenuOpen(false);
                    }}
                    className={`rounded-lg px-2.5 py-1.5 text-left text-xs font-medium ${
                      item.matchScreens.includes(screen)
                        ? "bg-[#793de2] text-white"
                        : "text-white/80 hover:bg-white/10"
                    }`}
                  >
                    {item.step} · {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
