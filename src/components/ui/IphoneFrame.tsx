"use client";

import React from "react";

/**
 * Exact implementation of Figma node 2901:4470 (iPhone 16/17 Free Mockup)
 * Original frame: 1280x2642, inner screen 1170x2532 (3.12x of 375x812).
 * Scaled 1:1 to wrap a 375x812 app viewport -> 411x848 chassis.
 */
export function IphoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-[848px] w-[411px] shrink-0 overflow-hidden rounded-[67px] bg-black shadow-[0_32px_90px_-15px_rgba(121,61,226,0.35),0_20px_50px_rgba(0,0,0,0.65)]">
      {/* 3-frame: multi-layered titanium / silver-white bezel */}
      <div className="pointer-events-none absolute inset-0 z-20">
        {/* 4-border-primary */}
        <div className="absolute inset-[1.6px] rounded-[65.5px] border-[4.2px] border-[#f7f7f7]" />
        {/* 3-border-dark */}
        <div className="absolute inset-0 rounded-[67px] border-[1.6px] border-[#9d9d9d]" />
        {/* 3-border-highlight */}
        <div className="absolute inset-[1.9px_1.6px_1.6px_1.6px] rounded-[66px] border-[1.6px] border-[#dfdedb] blur-[0.5px]" />
        {/* 3-border-bezel-reflect */}
        <div className="absolute inset-[7.4px] rounded-[60px] border-[0.8px] border-[#646464]/80 blur-[0.3px]" />
      </div>

      {/* 0-antenna bands */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <div className="absolute left-0 top-[756px] h-[5px] w-[6px] bg-[#ededed]/30 mix-blend-screen" />
        <div className="absolute bottom-0 left-[84px] h-[6px] w-[5px] bg-[#ededed]/30 mix-blend-screen" />
        <div className="absolute right-0 top-[85.5px] h-[5px] w-[6px] bg-[#ededed]/30 mix-blend-screen" />
        <div className="absolute left-0 top-[85.5px] h-[5px] w-[6px] bg-[#ededed]/30 mix-blend-screen" />
        <div className="absolute left-[326.5px] top-0 h-[6px] w-[5px] bg-[#ededed]/30 mix-blend-screen" />
        <div className="absolute right-0 top-[755.5px] h-[5px] w-[6px] bg-[#ededed]/30 mix-blend-screen" />
      </div>

      {/* 2-SCREEN (375x812 viewport) */}
      <div className="absolute inset-[18px] z-10 overflow-hidden rounded-[53px] bg-white">
        {children}
      </div>

      {/* Dynamic Island / Dual-Lens Camera (2901:4479) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[24px] z-30 h-[31px] w-[108px] -translate-x-1/2 overflow-hidden rounded-full bg-black shadow-inner ring-1 ring-white/5"
      >
        {/* Left main lens (lens2) */}
        <div className="absolute left-[5.5px] top-1/2 flex size-[21px] -translate-y-1/2 rotate-180 -scale-y-100 items-center justify-center rounded-full bg-[#141414]/60">
          <div className="relative size-[13.5px] rounded-full bg-black">
            <img
              src="/assets/figma/f0522b006e98c6b5.svg"
              alt=""
              className="absolute left-[2px] top-[2.6px] h-[8px] w-[2.8px]"
            />
            <img
              src="/assets/figma/0de19c2a4e8090a3.svg"
              alt=""
              className="absolute left-[8.8px] top-[2.6px] h-[8px] w-[2.8px] rotate-180 -scale-y-100"
            />
          </div>
        </div>

        {/* Right secondary lens (lens1) */}
        <div className="absolute right-[13px] top-1/2 size-[15px] -translate-y-1/2 rounded-full border border-[#0e0e0e] bg-[#121212]/80">
          <img
            src="/assets/figma/bf2b35f58c67abda.svg"
            alt=""
            className="absolute left-[3px] top-[3.6px] h-[6.5px] w-[2.2px]"
          />
          <img
            src="/assets/figma/f918693a2a4d4566.svg"
            alt=""
            className="absolute left-[8.6px] top-[3.6px] h-[6.5px] w-[2.2px] rotate-180 -scale-y-100"
          />
        </div>
      </div>
    </div>
  );
}
