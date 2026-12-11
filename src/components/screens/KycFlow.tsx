"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  Check,
  CheckCircle2,
  Fingerprint,
  ScanFace,
  Search,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { COUNTRIES } from "@/data/mockData";
import { useApp } from "@/context/AppContext";
import { MobileShell, ScreenHeader } from "@/components/ui/MobileShell";

export function KycVerifyScreen() {
  const { navigate, theme } = useApp();
  const isDark = theme === "dark";

  return (
    <MobileShell>
      <ScreenHeader title="Verify Identity" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6 pt-2">
        <div className="flex flex-col gap-5">
          <div>
            <h2 className={`text-[22px] font-semibold ${isDark ? "text-white" : "text-black"}`}>
              Let&apos;s Verify Your Identity
            </h2>
            <p className="mt-1.5 text-sm text-[#666d80]">
              Complete these quick steps to unlock full transfers, cards, and higher limits.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {[
              { step: "1", title: "Select Country", desc: "Choose your issuing region" },
              { step: "2", title: "Scan Government ID", desc: "National ID, Passport, or Driver's License" },
              { step: "3", title: "Security PIN & Biometrics", desc: "Touch ID and Face Recognition setup" },
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`flex items-center gap-4 rounded-2xl border p-4 ${
                  isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white"
                }`}
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#793de2]/15 text-sm font-bold text-[#793de2]">
                  {item.step}
                </div>
                <div>
                  <div className={`text-sm font-semibold ${isDark ? "text-white" : "text-black"}`}>
                    {item.title}
                  </div>
                  <div className="text-xs text-[#666d80]">{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("kyc-country")}
          className="flex h-[52px] w-full items-center justify-center rounded-xl bg-[#793de2] text-[16px] font-semibold text-white shadow-[0_8px_20px_rgba(121,61,226,0.3)]"
        >
          Start Verification
        </motion.button>
      </div>
    </MobileShell>
  );
}

export function KycCountryScreen() {
  const { navigate, theme, user, updateUser } = useApp();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(user.country);
  const isDark = theme === "dark";

  const filtered = COUNTRIES.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <MobileShell>
      <ScreenHeader title="Country of Residence" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6">
        <div className="flex flex-col gap-4 overflow-hidden">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#666d80]" />
            <input
              placeholder="Search country..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={`h-[46px] w-full rounded-xl border pl-10 pr-4 text-sm outline-none focus:border-[#793de2] ${
                isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
              }`}
            />
          </div>

          <div className="no-scrollbar flex max-h-[450px] flex-col gap-2 overflow-y-auto">
            {filtered.map((c) => {
              const active = selected === c.name;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setSelected(c.name)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                    active
                      ? "border-[#793de2] bg-[#793de2]/10"
                      : isDark
                        ? "border-[#383b4e] bg-[#252634]"
                        : "border-[#dfe1e7] bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{c.flag}</span>
                    <div>
                      <div className={`text-sm font-semibold ${isDark ? "text-white" : "text-black"}`}>
                        {c.name}
                      </div>
                      <div className="text-[11px] text-[#666d80]">{c.currency}</div>
                    </div>
                  </div>
                  {active && (
                    <div className="flex size-5 items-center justify-center rounded-full bg-[#793de2] text-white">
                      <Check className="size-3.5" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            updateUser({ country: selected });
            navigate("kyc-scan-id");
          }}
          className="mt-4 flex h-[52px] w-full items-center justify-center rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Continue
        </motion.button>
      </div>
    </MobileShell>
  );
}

export function KycScanIdScreen() {
  const { navigate, showToast } = useApp();
  const [flashOn, setFlashOn] = useState(false);

  return (
    <MobileShell darkStatusBar customBgClass="bg-[#12131c] text-white">
      <ScreenHeader lightText title="Scan ID Card" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6 pt-2 text-center">
        <div>
          <p className="text-sm text-white/70">
            Position your government ID inside the illuminated frame
          </p>
        </div>

        {/* Animated ID Scanner Frame */}
        <div className="relative mx-auto flex h-[220px] w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-[#793de2]/80 bg-gradient-to-br from-[#252634] to-[#191a24] p-5 shadow-[0_0_40px_rgba(121,61,226,0.25)]">
          {/* Mock ID Card */}
          <div className="flex h-full w-full items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 text-left backdrop-blur-sm">
            <img
              src="/assets/figma/57ee63e439f156e4.png"
              alt="ID Avatar"
              className="size-16 rounded-xl object-cover ring-2 ring-[#793de2]"
            />
            <div className="flex-1 space-y-1.5">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[#c4b5fd]">
                National Identity Card
              </div>
              <div className="text-sm font-semibold text-white">Alex Morgan</div>
              <div className="h-2 w-28 rounded-full bg-white/20" />
              <div className="h-2 w-20 rounded-full bg-white/15" />
            </div>
          </div>

          {/* Animated Laser Scan Line */}
          <motion.div
            animate={{ y: [-90, 90, -90] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-3 h-0.5 bg-gradient-to-r from-transparent via-[#40c4aa] to-transparent shadow-[0_0_14px_#40c4aa]"
          />
        </div>

        {/* Camera Capture Controls */}
        <div className="flex items-center justify-center gap-8">
          <button
            type="button"
            onClick={() => setFlashOn((v) => !v)}
            className={`flex size-12 items-center justify-center rounded-full transition ${
              flashOn ? "bg-amber-400 text-black" : "bg-[#252634] text-white"
            }`}
          >
            <Zap className="size-5" />
          </button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              showToast("ID verified successfully");
              navigate("kyc-fill-profile");
            }}
            className="flex size-[70px] items-center justify-center rounded-full border-4 border-white/30 bg-[#793de2] text-white shadow-xl"
          >
            <Camera className="size-7" />
          </motion.button>
          <button
            type="button"
            onClick={() => navigate("kyc-fill-profile")}
            className="flex size-12 items-center justify-center rounded-full bg-[#252634] text-xs font-semibold text-white/80"
          >
            Skip
          </button>
        </div>
      </div>
    </MobileShell>
  );
}

export function KycFillProfileScreen() {
  const { navigate, theme, user, updateUser } = useApp();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const isDark = theme === "dark";

  const fieldClass = `h-[48px] w-full rounded-xl border px-4 text-sm outline-none focus:border-[#793de2] ${
    isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
  }`;

  return (
    <MobileShell>
      <ScreenHeader title="Fill Your Profile" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6">
        <div className="flex flex-col gap-4">
          <div className="flex justify-center">
            <div className="relative">
              <img
                src={user.avatar}
                alt={name}
                className="size-24 rounded-full object-cover ring-4 ring-[#793de2]/20"
              />
              <span className="absolute bottom-0 right-0 flex size-7 items-center justify-center rounded-full bg-[#793de2] text-white shadow">
                <Camera className="size-3.5" />
              </span>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#666d80]">Full Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className={fieldClass} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#666d80]">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className={fieldClass} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#666d80]">Phone Number</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className={fieldClass} />
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            updateUser({ name, email, phone });
            navigate("kyc-create-pin");
          }}
          className="flex h-[52px] w-full items-center justify-center rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Continue
        </motion.button>
      </div>
    </MobileShell>
  );
}

export function KycCreatePinScreen() {
  const { navigate, theme, updateUser, showToast } = useApp();
  const [pin, setPin] = useState<string[]>(["1", "2", "3", ""]);
  const isDark = theme === "dark";

  const pushPin = (d: string) => {
    const idx = pin.findIndex((x) => x === "");
    if (idx === -1) return;
    const next = [...pin];
    next[idx] = d;
    setPin(next);
  };

  const popPin = () => {
    const revIdx = [...pin].reverse().findIndex((x) => x !== "");
    if (revIdx === -1) return;
    const idx = 3 - revIdx;
    const next = [...pin];
    next[idx] = "";
    setPin(next);
  };

  const filled = pin.every((d) => d !== "");

  return (
    <MobileShell>
      <ScreenHeader title="Create New PIN" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-4">
        <div className="text-center">
          <p className="text-sm text-[#666d80]">
            Add a 4-digit PIN number to make your Vaultly account extra secure.
          </p>

          <div className="mt-7 flex justify-center gap-4">
            {pin.map((d, i) => (
              <div
                key={i}
                className={`flex size-14 items-center justify-center rounded-2xl border text-2xl font-bold transition ${
                  d
                    ? "border-[#793de2] bg-[#793de2]/15 text-[#793de2]"
                    : isDark
                      ? "border-[#383b4e] bg-[#252634]"
                      : "border-[#dfe1e7] bg-white"
                }`}
              >
                {d ? "•" : ""}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-2">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((key, idx) => (
              <button
                key={idx}
                type="button"
                disabled={key === ""}
                onClick={() => (key === "⌫" ? popPin() : key && pushPin(key))}
                className={`flex h-12 items-center justify-center rounded-xl text-lg font-semibold transition active:scale-95 ${
                  key === ""
                    ? "pointer-events-none opacity-0"
                    : isDark
                      ? "bg-[#252634] text-white"
                      : "bg-white text-black shadow-xs"
                }`}
              >
                {key}
              </button>
            ))}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            disabled={!filled}
            onClick={() => {
              updateUser({ pin: pin.join("") });
              showToast("Security PIN saved");
              navigate("kyc-fingerprint");
            }}
            className={`flex h-[52px] w-full items-center justify-center rounded-xl text-[16px] font-semibold text-white ${
              filled ? "bg-[#793de2]" : "bg-[#793de2]/40"
            }`}
          >
            Continue
          </motion.button>
        </div>
      </div>
    </MobileShell>
  );
}

export function KycFingerprintScreen() {
  const { navigate, theme, showToast } = useApp();
  const [scanned, setScanned] = useState(false);
  const isDark = theme === "dark";

  return (
    <MobileShell>
      <ScreenHeader title="Set Fingerprint" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6 pt-2 text-center">
        <div>
          <p className="text-sm text-[#666d80]">
            Tap the fingerprint sensor below to enable instant biometric sign-in.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              setScanned(true);
              showToast("Fingerprint enrolled");
            }}
            className="relative flex size-40 items-center justify-center rounded-full bg-[#793de2]/10"
          >
            <motion.span
              animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full border-2 border-[#793de2]/40"
            />
            <Fingerprint
              className={`size-20 transition-colors duration-300 ${
                scanned ? "text-[#40c4aa]" : "text-[#793de2]"
              }`}
              strokeWidth={1.6}
            />
          </motion.button>

          {scanned && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 rounded-2xl bg-[#40c4aa]/15 px-4 py-2.5 text-xs font-semibold text-[#40c4aa]"
            >
              <ShieldCheck className="size-4" />
              <span>Touch ID verified &amp; ready</span>
            </motion.div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => navigate("kyc-face-intro")}
            className={`flex h-[50px] items-center justify-center rounded-xl border text-sm font-semibold ${
              isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
            }`}
          >
            Skip
          </button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("kyc-face-intro")}
            className="flex h-[50px] items-center justify-center rounded-xl bg-[#793de2] text-sm font-semibold text-white"
          >
            Continue
          </motion.button>
        </div>
      </div>
    </MobileShell>
  );
}

export function KycFaceIntroScreen() {
  const { navigate, theme } = useApp();
  const isDark = theme === "dark";

  return (
    <MobileShell>
      <ScreenHeader title="Face Recognition" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6 pt-2 text-center">
        <p className="text-sm text-[#666d80]">
          Add an extra layer of biometric protection with instant Face Recognition.
        </p>

        <div className="mx-auto flex size-48 items-center justify-center rounded-3xl border-2 border-dashed border-[#793de2]/40 bg-[#793de2]/10">
          <ScanFace className="size-24 text-[#793de2]" strokeWidth={1.5} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => navigate("home")}
            className={`flex h-[50px] items-center justify-center rounded-xl border text-sm font-semibold ${
              isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
            }`}
          >
            Skip
          </button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("kyc-face-scan")}
            className="flex h-[50px] items-center justify-center rounded-xl bg-[#793de2] text-sm font-semibold text-white"
          >
            Scan Face
          </motion.button>
        </div>
      </div>
    </MobileShell>
  );
}

export function KycFaceScanScreen() {
  const { navigate } = useApp();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + 5;
      });
    }, 90);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const t = setTimeout(() => navigate("kyc-face-success"), 350);
      return () => clearTimeout(t);
    }
  }, [progress, navigate]);

  return (
    <MobileShell darkStatusBar customBgClass="bg-[#12131c] text-white">
      <ScreenHeader lightText title="Scanning Face" />
      <div className="flex h-[calc(100%-60px)] flex-col items-center justify-between px-5 pb-8 pt-4 text-center">
        <p className="text-sm text-white/75">Keep your face centered inside the frame</p>

        <div className="relative flex size-64 items-center justify-center overflow-hidden rounded-full border-4 border-[#793de2] shadow-[0_0_50px_rgba(121,61,226,0.45)]">
          <img
            src="/assets/figma/7a62e67f60ee35e6.png"
            alt="Face biometric scan"
            className="size-full object-cover opacity-85"
          />
          <motion.div
            animate={{ y: [-110, 110, -110] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#40c4aa] to-transparent shadow-[0_0_18px_#40c4aa]"
          />
        </div>

        <div className="w-full space-y-2">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-white/70">Biometric Match</span>
            <span className="tabular-nums text-[#40c4aa]">{progress}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#793de2] to-[#40c4aa]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </MobileShell>
  );
}

export function KycFaceSuccessScreen() {
  const { jumpTo, theme } = useApp();
  const isDark = theme === "dark";

  return (
    <MobileShell>
      <div className="flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 320, damping: 20 }}
          className="flex size-24 items-center justify-center rounded-full bg-[#40c4aa]/15 text-[#40c4aa]"
        >
          <CheckCircle2 className="size-12" />
        </motion.div>

        <h2 className={`mt-6 text-[24px] font-semibold ${isDark ? "text-white" : "text-black"}`}>
          You&apos;re All Set!
        </h2>
        <p className="mt-2 text-sm text-[#666d80]">
          Your identity, PIN, and biometric protections are active. Welcome to Vaultly.
        </p>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => jumpTo("home")}
          className="mt-8 flex h-[52px] w-full items-center justify-center rounded-xl bg-[#793de2] text-[16px] font-semibold text-white shadow-[0_8px_20px_rgba(121,61,226,0.3)]"
        >
          Go to Home Dashboard
        </motion.button>
      </div>
    </MobileShell>
  );
}
