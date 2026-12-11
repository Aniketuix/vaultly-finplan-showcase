"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Eye, EyeOff, Lock, Mail, Phone, Smartphone, User } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { MobileShell, ScreenHeader } from "@/components/ui/MobileShell";

export function AuthHubScreen() {
  const { navigate, theme, showToast } = useApp();
  const isDark = theme === "dark";

  return (
    <MobileShell>
      <div className="flex h-full flex-col justify-between px-5 pb-6 pt-3">
        <div className="flex justify-center">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-[#793de2]">
              <img src="/assets/figma/323d95c54d42e4e4.svg" alt="Vaultly" className="size-4" />
            </div>
            <span className={`text-lg font-semibold ${isDark ? "text-white" : "text-black"}`}>
              Vaultly
            </span>
          </div>
        </div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="mx-auto flex size-[200px] items-center justify-center"
        >
          <img
            src="/assets/figma/c6b9b22b0e2ce3c4.png"
            alt="Financial growth"
            className="size-full object-contain drop-shadow-[0_20px_30px_rgba(121,61,226,0.25)]"
          />
        </motion.div>

        <div className="flex flex-col gap-3">
          <div className="mb-2 text-center">
            <h1 className={`text-[24px] font-semibold ${isDark ? "text-white" : "text-black"}`}>
              Let&apos;s Get Started
            </h1>
            <p className="mt-1.5 text-[14px] text-[#666d80]">
              Sign in to manage your accounts, cards, and automated financial plan.
            </p>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("login-email")}
            className="flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#793de2] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(121,61,226,0.3)]"
          >
            <Mail className="size-4" />
            <span>Sign in with Email</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("login-phone")}
            className={`flex h-[50px] w-full items-center justify-center gap-2 rounded-xl border text-[15px] font-semibold transition ${
              isDark
                ? "border-[#383b4e] bg-[#252634] text-white hover:bg-[#2f3142]"
                : "border-[#dfe1e7] bg-white text-black hover:bg-[#eceff3]"
            }`}
          >
            <Phone className="size-4 text-[#793de2]" />
            <span>Sign in with Phone</span>
          </motion.button>

          <div className="my-1 flex items-center gap-3">
            <div className={`h-px flex-1 ${isDark ? "bg-[#383b4e]" : "bg-[#dfe1e7]"}`} />
            <span className="text-xs text-[#666d80]">or continue with</span>
            <div className={`h-px flex-1 ${isDark ? "bg-[#383b4e]" : "bg-[#dfe1e7]"}`} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                showToast("Signed in with Google");
                navigate("home");
              }}
              className={`flex h-[46px] items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition ${
                isDark
                  ? "border-[#383b4e] bg-[#252634] text-white"
                  : "border-[#dfe1e7] bg-white text-black"
              }`}
            >
              <img src="/assets/figma/bdb880da102d96dd.svg" alt="Google" className="size-4" />
              <span>Google</span>
            </button>
            <button
              type="button"
              onClick={() => {
                showToast("Signed in with Apple");
                navigate("home");
              }}
              className={`flex h-[46px] items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition ${
                isDark
                  ? "border-[#383b4e] bg-[#252634] text-white"
                  : "border-[#dfe1e7] bg-white text-black"
              }`}
            >
              <img src="/assets/figma/ac8698be5d02c840.svg" alt="Social" className="size-4" />
              <span>Apple ID</span>
            </button>
          </div>

          <p className="mt-2 text-center text-xs text-[#666d80]">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("register")}
              className="font-semibold text-[#793de2] hover:underline"
            >
              Create Account
            </button>
          </p>
        </div>
      </div>
    </MobileShell>
  );
}

export function LoginScreen({ mode }: { mode: "email" | "phone" }) {
  const { navigate, theme, user, showToast } = useApp();
  const [identifier, setIdentifier] = useState(mode === "email" ? user.email : user.phone);
  const [password, setPassword] = useState("••••••••••");
  const [showPass, setShowPass] = useState(false);
  const isDark = theme === "dark";

  const inputClass = `h-[50px] w-full rounded-xl border px-10 text-sm outline-none transition focus:border-[#793de2] ${
    isDark
      ? "border-[#383b4e] bg-[#252634] text-white placeholder:text-[#666d80]"
      : "border-[#dfe1e7] bg-white text-black placeholder:text-[#666d80]"
  }`;

  return (
    <MobileShell>
      <ScreenHeader />
      <div className="flex flex-col gap-5 px-5 pb-6">
        <div>
          <h1 className={`text-[24px] font-semibold ${isDark ? "text-white" : "text-black"}`}>
            Welcome Back 👋
          </h1>
          <p className="mt-1 text-sm text-[#666d80]">
            {mode === "email"
              ? "Sign in with your registered email address."
              : "Sign in with your verified mobile number."}
          </p>
        </div>

        {/* Mode Switcher */}
        <div
          className={`grid grid-cols-2 rounded-xl p-1 ${
            isDark ? "bg-[#252634]" : "bg-[#eceff3]"
          }`}
        >
          <button
            type="button"
            onClick={() => navigate("login-email")}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              mode === "email"
                ? "bg-[#793de2] text-white shadow-sm"
                : "text-[#666d80]"
            }`}
          >
            Email
          </button>
          <button
            type="button"
            onClick={() => navigate("login-phone")}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              mode === "phone"
                ? "bg-[#793de2] text-white shadow-sm"
                : "text-[#666d80]"
            }`}
          >
            Phone Number
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#666d80]">
              {mode === "email" ? "Email Address" : "Phone Number"}
            </label>
            <div className="relative">
              {mode === "email" ? (
                <Mail className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#666d80]" />
              ) : (
                <Smartphone className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#666d80]" />
              )}
              <input
                type={mode === "email" ? "email" : "tel"}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#666d80]">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#666d80]" />
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${inputClass} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#666d80]"
              >
                {showPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => navigate("forgot-method")}
              className="text-xs font-semibold text-[#793de2] hover:underline"
            >
              Forgot Password?
            </button>
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            showToast("Signed in as Alex Morgan");
            navigate("home");
          }}
          className="mt-2 flex h-[52px] w-full items-center justify-center rounded-xl bg-[#793de2] text-[16px] font-semibold text-white shadow-[0_8px_20px_rgba(121,61,226,0.3)]"
        >
          Sign In
        </motion.button>

        <p className="text-center text-xs text-[#666d80]">
          New to Vaultly?{" "}
          <button
            type="button"
            onClick={() => navigate("register")}
            className="font-semibold text-[#793de2]"
          >
            Register
          </button>
        </p>
      </div>
    </MobileShell>
  );
}

export function RegisterScreen() {
  const { navigate, theme, updateUser } = useApp();
  const [name, setName] = useState("Alex Morgan");
  const [email, setEmail] = useState("alex.morgan@vaultly.io");
  const [phone, setPhone] = useState("+1 (415) 890-4312");
  const [password, setPassword] = useState("Vaultly#2026");
  const isDark = theme === "dark";

  const inputClass = `h-[48px] w-full rounded-xl border px-10 text-sm outline-none focus:border-[#793de2] ${
    isDark
      ? "border-[#383b4e] bg-[#252634] text-white"
      : "border-[#dfe1e7] bg-white text-black"
  }`;

  return (
    <MobileShell>
      <ScreenHeader />
      <div className="flex flex-col gap-4 px-5 pb-6">
        <div>
          <h1 className={`text-[24px] font-semibold ${isDark ? "text-white" : "text-black"}`}>
            Create Account
          </h1>
          <p className="mt-1 text-sm text-[#666d80]">
            Join Vaultly and complete quick KYC verification.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-[#666d80]">Full Name</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#666d80]" />
              <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#666d80]">Email</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#666d80]" />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#666d80]">Phone</label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#666d80]" />
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#666d80]">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#666d80]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            updateUser({ name, email, phone });
            navigate("kyc-verify");
          }}
          className="mt-2 flex h-[52px] w-full items-center justify-center rounded-xl bg-[#793de2] text-[16px] font-semibold text-white shadow-[0_8px_20px_rgba(121,61,226,0.3)]"
        >
          Continue to KYC Setup
        </motion.button>
      </div>
    </MobileShell>
  );
}

export function ForgotMethodScreen() {
  const { navigate, theme } = useApp();
  const [method, setMethod] = useState<"sms" | "email">("email");
  const isDark = theme === "dark";

  return (
    <MobileShell>
      <ScreenHeader title="Forgot Password" />
      <div className="flex flex-col justify-between px-5 pb-6 pt-2">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-[#666d80]">
            Select which contact details we should use to reset your password.
          </p>

          {[
            { id: "sms" as const, title: "Via SMS", detail: "+1 (415) •••-4312", icon: Phone },
            { id: "email" as const, title: "Via Email", detail: "alex.••••@vaultly.io", icon: Mail },
          ].map((opt) => {
            const Icon = opt.icon;
            const selected = method === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMethod(opt.id)}
                className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition ${
                  selected
                    ? "border-[#793de2] bg-[#793de2]/10"
                    : isDark
                      ? "border-[#383b4e] bg-[#252634]"
                      : "border-[#dfe1e7] bg-white"
                }`}
              >
                <div className="flex size-12 items-center justify-center rounded-full bg-[#793de2]/15 text-[#793de2]">
                  <Icon className="size-5" />
                </div>
                <div>
                  <div className="text-xs text-[#666d80]">{opt.title}</div>
                  <div className={`text-sm font-semibold ${isDark ? "text-white" : "text-black"}`}>
                    {opt.detail}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("forgot-code")}
          className="mt-10 flex h-[52px] w-full items-center justify-center rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Send Verification Code
        </motion.button>
      </div>
    </MobileShell>
  );
}

export function ForgotCodeScreen() {
  const { navigate, theme } = useApp();
  const [digits, setDigits] = useState<string[]>(["4", "8", "2", ""]);
  const isDark = theme === "dark";

  const pushDigit = (d: string) => {
    const idx = digits.findIndex((x) => x === "");
    if (idx === -1) return;
    const next = [...digits];
    next[idx] = d;
    setDigits(next);
  };

  const popDigit = () => {
    const revIdx = [...digits].reverse().findIndex((x) => x !== "");
    if (revIdx === -1) return;
    const idx = 3 - revIdx;
    const next = [...digits];
    next[idx] = "";
    setDigits(next);
  };

  const filled = digits.every((d) => d !== "");

  return (
    <MobileShell>
      <ScreenHeader title="Input Code" />
      <div className="flex h-full flex-col justify-between px-5 pb-4">
        <div className="text-center">
          <p className="text-sm text-[#666d80]">
            Enter the 4-digit verification code sent to <strong className="text-[#793de2]">alex.morgan@vaultly.io</strong>
          </p>

          <div className="mt-6 flex justify-center gap-3">
            {digits.map((d, i) => (
              <div
                key={i}
                className={`flex size-14 items-center justify-center rounded-2xl border text-xl font-semibold transition ${
                  d
                    ? "border-[#793de2] bg-[#793de2]/10"
                    : isDark
                      ? "border-[#383b4e] bg-[#252634]"
                      : "border-[#dfe1e7] bg-white"
                } ${isDark ? "text-white" : "text-black"}`}
              >
                {d || "•"}
              </div>
            ))}
          </div>
        </div>

        {/* Numeric Keypad */}
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-2">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((key, idx) => (
              <button
                key={idx}
                type="button"
                disabled={key === ""}
                onClick={() => (key === "⌫" ? popDigit() : key && pushDigit(key))}
                className={`flex h-12 items-center justify-center rounded-xl text-lg font-semibold transition active:scale-95 ${
                  key === ""
                    ? "pointer-events-none opacity-0"
                    : isDark
                      ? "bg-[#252634] text-white hover:bg-[#2f3142]"
                      : "bg-white text-black shadow-xs hover:bg-[#eceff3]"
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
            onClick={() => navigate("forgot-new-password")}
            className={`flex h-[52px] w-full items-center justify-center rounded-xl text-[16px] font-semibold text-white transition ${
              filled ? "bg-[#793de2]" : "bg-[#793de2]/40"
            }`}
          >
            Verify Code
          </motion.button>
        </div>
      </div>
    </MobileShell>
  );
}

export function ForgotNewPasswordScreen() {
  const { navigate, theme } = useApp();
  const [pass1, setPass1] = useState("Vaultly#2026");
  const [pass2, setPass2] = useState("Vaultly#2026");
  const isDark = theme === "dark";

  return (
    <MobileShell>
      <ScreenHeader title="Create New Password" />
      <div className="flex flex-col gap-4 px-5 pt-2">
        <p className="text-sm text-[#666d80]">
          Your new password must be different from previously used passwords.
        </p>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#666d80]">New Password</label>
          <input
            type="password"
            value={pass1}
            onChange={(e) => setPass1(e.target.value)}
            className={`h-[50px] w-full rounded-xl border px-4 text-sm outline-none focus:border-[#793de2] ${
              isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
            }`}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#666d80]">Confirm Password</label>
          <input
            type="password"
            value={pass2}
            onChange={(e) => setPass2(e.target.value)}
            className={`h-[50px] w-full rounded-xl border px-4 text-sm outline-none focus:border-[#793de2] ${
              isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
            }`}
          />
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("forgot-success")}
          className="mt-4 flex h-[52px] w-full items-center justify-center rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Reset Password
        </motion.button>
      </div>
    </MobileShell>
  );
}

export function ForgotSuccessScreen() {
  const { navigate, theme } = useApp();
  const isDark = theme === "dark";

  return (
    <MobileShell>
      <div className="flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="flex size-24 items-center justify-center rounded-full bg-[#40c4aa]/15 text-[#40c4aa]"
        >
          <CheckCircle2 className="size-12" />
        </motion.div>

        <h2 className={`mt-6 text-[24px] font-semibold ${isDark ? "text-white" : "text-black"}`}>
          Password Reset!
        </h2>
        <p className="mt-2 text-sm text-[#666d80]">
          Your password has been updated securely. You can now sign in to your Vaultly account.
        </p>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("login-email")}
          className="mt-8 flex h-[52px] w-full items-center justify-center rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Back to Sign In
        </motion.button>
      </div>
    </MobileShell>
  );
}
