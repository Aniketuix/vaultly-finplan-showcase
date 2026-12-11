"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { MobileShell } from "@/components/ui/MobileShell";

const ONBOARDING_SLIDES = [
  {
    id: "onboarding-1" as const,
    step: 0,
    title: "Seamless Money Management",
    subtitle:
      "Track spending, send instant transfers, and manage every card in one intuitive financial hub.",
    image: "/assets/figma/c84453f9079d1805.png",
  },
  {
    id: "onboarding-2" as const,
    step: 1,
    title: "Smart Analytics & Live KPIs",
    subtitle:
      "Visualize monthly cash flow, monitor income vs. expenses, and stay ahead of your savings goals.",
    image: "/assets/figma/d845095d433c6df7.png",
  },
  {
    id: "onboarding-3" as const,
    step: 2,
    title: "Bank-Grade Security & Speed",
    subtitle:
      "Protected with biometric Face ID, instant card freeze, and real-time QR & bill settlements.",
    image: "/assets/figma/652401a2425208a6.png",
  },
];

export function SplashScreen() {
  const { navigate } = useApp();

  useEffect(() => {
    const t = setTimeout(() => {
      navigate("onboarding-1");
    }, 2200);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <MobileShell
      darkStatusBar
      customBgClass="bg-gradient-to-br from-[#8b45f5] via-[#5824ad] to-[#2d0d65] text-white"
    >
      <div
        onClick={() => navigate("onboarding-1")}
        className="flex h-full cursor-pointer flex-col items-center justify-center px-6"
      >
        <motion.div
          initial={{ scale: 0.72, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-4"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="flex size-[100px] items-center justify-center rounded-3xl bg-white/10 p-4 backdrop-blur-md ring-1 ring-white/25 shadow-2xl"
          >
            <img
              src="/assets/figma/323d95c54d42e4e4.svg"
              alt="Vaultly Logo"
              className="size-16"
            />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.55 }}
            className="text-[40px] font-semibold tracking-tight text-white"
          >
            Vaultly
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            transition={{ delay: 0.45 }}
            className="text-xs font-medium tracking-widest uppercase text-white/80"
          >
            Smart Financial Plan
          </motion.p>
        </motion.div>
      </div>
    </MobileShell>
  );
}

export function OnboardingScreen({ slideIndex }: { slideIndex: 0 | 1 | 2 }) {
  const { navigate, theme } = useApp();
  const slide = ONBOARDING_SLIDES[slideIndex];
  const isDark = theme === "dark";

  const handleNext = () => {
    if (slideIndex === 0) navigate("onboarding-2");
    else if (slideIndex === 1) navigate("onboarding-3");
    else navigate("auth");
  };

  return (
    <MobileShell>
      <div className="flex h-full flex-col justify-between px-5 pb-6 pt-2">
        {/* Top bar with Brand + Skip */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-[#793de2]">
              <img
                src="/assets/figma/323d95c54d42e4e4.svg"
                alt="Vaultly"
                className="size-4"
              />
            </div>
            <span className={`text-base font-semibold ${isDark ? "text-white" : "text-black"}`}>
              Vaultly
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate("auth")}
            className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition ${
              isDark
                ? "border-[#383b4e] text-[#f8f6fc] hover:bg-[#252634]"
                : "border-[#c1c7d0] text-black hover:bg-[#eceff3]"
            }`}
          >
            Skip
          </button>
        </div>

        {/* Phone mockup illustration */}
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto my-2 flex h-[340px] w-[250px] items-center justify-center"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-contain drop-shadow-[0_24px_35px_rgba(121,61,226,0.2)]"
          />
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t ${
              isDark ? "from-[#1a1b25]" : "from-[#f8f6fc]"
            } to-transparent`}
          />
        </motion.div>

        {/* Bottom Copy + Stepper + CTA */}
        <div className="flex flex-col gap-5">
          <motion.div
            key={`${slide.id}-copy`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="text-center"
          >
            <h2
              className={`text-[24px] font-semibold leading-tight tracking-tight ${
                isDark ? "text-white" : "text-[#0d0d12]"
              }`}
            >
              {slide.title}
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#666d80]">{slide.subtitle}</p>
          </motion.div>

          {/* Progress Dots */}
          <div className="flex items-center justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() =>
                  navigate(i === 0 ? "onboarding-1" : i === 1 ? "onboarding-2" : "onboarding-3")
                }
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === slide.step
                    ? "w-7 bg-[#793de2]"
                    : isDark
                      ? "w-2 bg-[#383b4e]"
                      : "w-2 bg-[#dfe1e7]"
                }`}
              />
            ))}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={handleNext}
            className="flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#793de2] text-[16px] font-semibold text-white shadow-[0_8px_20px_rgba(121,61,226,0.3)] transition hover:bg-[#6a32cc]"
          >
            <span>{slideIndex === 2 ? "Get Started" : "Continue"}</span>
            <ChevronRight className="size-5" />
          </motion.button>
        </div>
      </div>
    </MobileShell>
  );
}
