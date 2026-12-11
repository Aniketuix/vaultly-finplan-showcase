"use client";

import {
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Music,
  Smartphone,
  Tv,
  Zap,
} from "lucide-react";
import { Transaction } from "@/types/app";

export function TransactionIcon({
  iconType,
  isDark,
}: {
  iconType: Transaction["iconType"];
  isDark?: boolean;
}) {
  const boxClass = `flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
    isDark ? "bg-[#252634]" : "bg-[#eceff3]"
  }`;

  if (iconType === "dribbble") {
    return (
      <div className={boxClass}>
        <img
          src="/assets/figma/2bd70a07a30c0e74.svg"
          alt="Dribbble"
          className="size-6"
        />
      </div>
    );
  }

  if (iconType === "receive") {
    return (
      <div className={boxClass}>
        <CreditCard className={`size-5 ${isDark ? "text-[#f8f6fc]" : "text-[#272835]"}`} />
      </div>
    );
  }

  if (iconType === "electricity") {
    return (
      <div className={`${boxClass} !bg-[#ffebc9]/30`}>
        <Zap className="size-5 text-amber-500" />
      </div>
    );
  }

  if (iconType === "spotify") {
    return (
      <div className={`${boxClass} !bg-[#40c4aa]/15`}>
        <Music className="size-5 text-[#40c4aa]" />
      </div>
    );
  }

  if (iconType === "apple") {
    return (
      <div className={boxClass}>
        <Smartphone className={`size-5 ${isDark ? "text-[#f8f6fc]" : "text-[#272835]"}`} />
      </div>
    );
  }

  if (iconType === "netflix") {
    return (
      <div className={`${boxClass} !bg-[#df1c41]/15`}>
        <Tv className="size-5 text-[#df1c41]" />
      </div>
    );
  }

  if (iconType === "salary") {
    return (
      <div className={`${boxClass} !bg-[#40c4aa]/15`}>
        <ArrowDownLeft className="size-5 text-[#40c4aa]" />
      </div>
    );
  }

  return (
    <div className={`${boxClass} !bg-[#793de2]/15`}>
      <ArrowUpRight className="size-5 text-[#793de2]" />
    </div>
  );
}
