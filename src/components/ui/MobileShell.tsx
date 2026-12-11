"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, Wifi, Battery, Signal } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BottomTab } from "@/types/app";
import { BottomNav } from "./BottomNav";

interface MobileShellProps {
  children: React.ReactNode;
  activeTab?: BottomTab;
  hideChrome?: boolean;
  darkStatusBar?: boolean;
  customBgClass?: string;
}

export function MobileShell({
  children,
  activeTab,
  hideChrome = false,
  darkStatusBar = false,
  customBgClass,
}: MobileShellProps) {
  const { theme, toast } = useApp();
  const isDark = theme === "dark" || darkStatusBar;

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden transition-colors duration-300 ${
        customBgClass
          ? customBgClass
          : theme === "dark"
            ? "bg-[#1a1b25] text-[#f8f6fc]"
            : "bg-[#f8f6fc] text-black"
      }`}
    >
      {/* iOS Status Bar */}
      {!hideChrome && (
        <div
          className={`relative z-30 flex h-[44px] w-full shrink-0 items-center justify-between px-6 pt-1 select-none ${
            isDark ? "text-[#f8f6fc]" : "text-black"
          }`}
        >
          <span className="text-[15px] font-semibold tracking-tight">9:41</span>
          <div className="flex items-center gap-1.5">
            <Signal className="size-3.5" strokeWidth={2.4} />
            <Wifi className="size-3.5" strokeWidth={2.4} />
            <Battery className="size-4" strokeWidth={2.2} />
          </div>
        </div>
      )}

      {/* Main Scrollable Screen Content */}
      <div className="no-scrollbar relative flex-1 overflow-y-auto overflow-x-hidden">
        {children}
      </div>

      {/* Bottom Tab Navigation */}
      {activeTab && <BottomNav activeTab={activeTab} />}

      {/* Floating Toast Notification inside device */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="pointer-events-none absolute inset-x-5 bottom-[106px] z-50 flex justify-center"
          >
            <div className="flex items-center gap-2 rounded-2xl bg-[#272835] px-4 py-2.5 text-xs font-medium text-white shadow-xl ring-1 ring-white/15">
              <span className="size-2 rounded-full bg-[#40c4aa]" />
              <span>{toast}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* iOS Home Indicator */}
      {!hideChrome && (
        <div className="pointer-events-none relative z-30 flex h-[28px] w-full shrink-0 items-end justify-center pb-2">
          <div
            className={`h-[5px] w-[134px] rounded-full ${
              isDark ? "bg-white/30" : "bg-black/25"
            }`}
          />
        </div>
      )}
    </div>
  );
}

export function ScreenHeader({
  title,
  onBack,
  rightSlot,
  lightText = false,
}: {
  title?: string;
  onBack?: () => void;
  rightSlot?: React.ReactNode;
  lightText?: boolean;
}) {
  const { goBack, theme } = useApp();
  const isDark = theme === "dark" || lightText;

  return (
    <div className="flex items-center justify-between px-5 pt-2 pb-3">
      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        onClick={onBack ?? goBack}
        aria-label="Go back"
        className={`flex size-10 items-center justify-center rounded-full border transition-colors ${
          isDark
            ? "border-[#383b4e] bg-[#252634]/70 text-white hover:bg-[#2f3142]"
            : "border-[#dfe1e7] bg-white text-black shadow-xs hover:bg-[#eceff3]"
        }`}
      >
        <ChevronLeft className="size-5" />
      </motion.button>

      {title && (
        <h1
          className={`text-[18px] font-semibold tracking-tight ${
            isDark ? "text-white" : "text-black"
          }`}
        >
          {title}
        </h1>
      )}

      <div className="flex size-10 items-center justify-end">{rightSlot}</div>
    </div>
  );
}
