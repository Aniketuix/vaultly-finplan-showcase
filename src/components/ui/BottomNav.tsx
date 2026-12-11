"use client";

import { motion } from "framer-motion";
import { BarChart2, CreditCard, Home, ScanLine, User } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BottomTab, ScreenId } from "@/types/app";

const TABS: { id: BottomTab; screen: ScreenId; label: string; icon: typeof Home }[] = [
  { id: "home", screen: "home", label: "Home", icon: Home },
  { id: "activity", screen: "activity", label: "Statistics", icon: BarChart2 },
  { id: "scan", screen: "scan-qr", label: "Scan QR", icon: ScanLine },
  { id: "card", screen: "my-card", label: "My Card", icon: CreditCard },
  { id: "profile", screen: "profile", label: "Profile", icon: User },
];

export function BottomNav({ activeTab }: { activeTab: BottomTab }) {
  const { jumpTo, theme } = useApp();
  const isDark = theme === "dark";

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[34px] z-30 flex justify-center px-4">
      <div className="pointer-events-auto relative flex h-[60px] w-[320px] items-center justify-between px-[6px]">
        {/* Gooey pill backdrop matching Figma Union */}
        <div
          className={`absolute inset-0 rounded-[30px] shadow-lg transition-colors duration-300 ${
            isDark
              ? "bg-[#252736]/95 ring-1 ring-white/10 shadow-black/40"
              : "bg-[#dfe1e7]/95 ring-1 ring-black/5 shadow-[#101828]/10"
          } backdrop-blur-md`}
        />

        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isCenter = tab.id === "scan";
          const isActive = activeTab === tab.id;

          if (isCenter) {
            return (
              <motion.button
                key={tab.id}
                type="button"
                aria-label={tab.label}
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.06 }}
                onClick={() => jumpTo(tab.screen)}
                className="relative z-10 flex size-[48px] items-center justify-center rounded-full bg-[#793de2] text-white shadow-[0_6px_16px_rgba(121,61,226,0.45)] transition-shadow hover:shadow-[0_8px_22px_rgba(121,61,226,0.6)]"
              >
                <Icon className="size-[20px]" strokeWidth={2.2} />
              </motion.button>
            );
          }

          return (
            <motion.button
              key={tab.id}
              type="button"
              aria-label={tab.label}
              whileTap={{ scale: 0.92 }}
              onClick={() => jumpTo(tab.screen)}
              className={`relative z-10 flex size-[48px] items-center justify-center rounded-full transition-colors ${
                isActive
                  ? isDark
                    ? "text-[#1a1b25]"
                    : "text-white"
                  : isDark
                    ? "text-[#9ca3af] hover:text-white"
                    : "text-[#272835] hover:text-[#793de2]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="bottom-nav-active-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  className={`absolute inset-0 rounded-full ${
                    isDark ? "bg-[#f8f6fc]" : "bg-[#272835]"
                  }`}
                />
              )}
              <Icon className="relative z-10 size-[20px]" strokeWidth={2} />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
