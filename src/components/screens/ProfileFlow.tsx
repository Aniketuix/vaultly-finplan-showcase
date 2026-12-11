"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ChevronRight,
  Globe,
  Headphones,
  LogOut,
  Moon,
  Shield,
  UserCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { MobileShell, ScreenHeader } from "@/components/ui/MobileShell";

export function ProfileScreen() {
  const { theme, toggleTheme, user, language, setLanguage, navigate, jumpTo, showToast } =
    useApp();
  const [langSheet, setLangSheet] = useState(false);
  const [logoutSheet, setLogoutSheet] = useState(false);
  const isDark = theme === "dark";

  const languages = ["English (US)", "English (UK)", "Spanish", "French", "German", "Japanese"];

  return (
    <MobileShell activeTab="profile">
      <div className="relative flex min-h-full flex-col gap-5 px-5 pb-28 pt-2">
        <h1
          className={`text-center text-[22px] font-semibold tracking-tight ${
            isDark ? "text-white" : "text-black"
          }`}
        >
          Profile
        </h1>

        {/* Avatar Hero */}
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="size-20 rounded-full object-cover ring-4 ring-[#793de2]/25"
            />
          </div>
          <h2 className={`mt-3 text-lg font-semibold ${isDark ? "text-white" : "text-black"}`}>
            {user.name}
          </h2>
          <p className="text-xs text-[#666d80]">{user.email}</p>
        </div>

        {/* Settings List */}
        <div
          className={`flex flex-col divide-y rounded-2xl border ${
            isDark
              ? "divide-[#383b4e] border-[#383b4e] bg-[#252634]"
              : "divide-[#dfe1e7] border-[#dfe1e7] bg-white"
          }`}
        >
          {[
            {
              label: "Edit Profile",
              icon: UserCheck,
              action: () => navigate("edit-profile"),
            },
            {
              label: "Notifications",
              icon: Bell,
              action: () => navigate("profile-notifications"),
            },
            {
              label: "Language",
              value: language,
              icon: Globe,
              action: () => setLangSheet(true),
            },
            {
              label: "Security",
              icon: Shield,
              action: () => navigate("profile-security"),
            },
            {
              label: "Contact Us",
              icon: Headphones,
              action: () => navigate("profile-contact"),
            },
          ].map((row) => {
            const Icon = row.icon;
            return (
              <button
                key={row.label}
                type="button"
                onClick={row.action}
                className="flex items-center justify-between px-4 py-3.5 text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-[#793de2]/12 text-[#793de2]">
                    <Icon className="size-4" />
                  </div>
                  <span className="text-sm font-medium">{row.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {row.value && <span className="text-xs text-[#666d80]">{row.value}</span>}
                  <ChevronRight className="size-4 text-[#666d80]" />
                </div>
              </button>
            );
          })}

          {/* Dark Mode Toggle Row */}
          <div className="flex items-center justify-between px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-xl bg-[#793de2]/12 text-[#793de2]">
                <Moon className="size-4" />
              </div>
              <span className="text-sm font-medium">Dark Mode</span>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Dark Mode"
              className={`relative h-6 w-11 rounded-full transition-colors ${
                isDark ? "bg-[#793de2]" : "bg-[#c1c7d0]"
              }`}
            >
              <span
                className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform ${
                  isDark ? "left-[22px]" : "left-0.5"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Logout Row */}
        <button
          type="button"
          onClick={() => setLogoutSheet(true)}
          className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left ${
            isDark
              ? "border-[#383b4e] bg-[#252634] text-[#df1c41]"
              : "border-[#dfe1e7] bg-white text-[#df1c41]"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-[#df1c41]/12">
              <LogOut className="size-4" />
            </div>
            <span className="text-sm font-semibold">Logout</span>
          </div>
          <ChevronRight className="size-4" />
        </button>

        {/* Language Bottom Sheet */}
        <AnimatePresence>
          {langSheet && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLangSheet(false)}
              className="fixed sm:absolute inset-0 z-40 flex items-end bg-black/55 backdrop-blur-xs"
            >
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                onClick={(e) => e.stopPropagation()}
                className={`w-full rounded-t-3xl p-5 shadow-2xl ${
                  isDark ? "bg-[#252634] text-white" : "bg-white text-black"
                }`}
              >
                <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#666d80]/40" />
                <h3 className="mb-3 text-base font-semibold">Select Language</h3>
                <div className="grid grid-cols-2 gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => {
                        setLanguage(lang);
                        showToast(`Language set to ${lang}`);
                        setLangSheet(false);
                      }}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold ${
                        language === lang
                          ? "border-[#793de2] bg-[#793de2]/15 text-[#793de2]"
                          : isDark
                            ? "border-[#383b4e]"
                            : "border-[#dfe1e7]"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Logout Confirmation Sheet */}
        <AnimatePresence>
          {logoutSheet && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLogoutSheet(false)}
              className="fixed sm:absolute inset-0 z-40 flex items-end bg-black/55 backdrop-blur-xs"
            >
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                onClick={(e) => e.stopPropagation()}
                className={`w-full rounded-t-3xl p-6 text-center shadow-2xl ${
                  isDark ? "bg-[#252634] text-white" : "bg-white text-black"
                }`}
              >
                <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#666d80]/40" />
                <h3 className="text-lg font-semibold text-[#df1c41]">Logout</h3>
                <p className="mt-1 text-xs text-[#666d80]">
                  Are you sure you want to log out of Vaultly?
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setLogoutSheet(false)}
                    className={`h-11 rounded-xl text-sm font-semibold ${
                      isDark ? "bg-[#1a1b25]" : "bg-[#eceff3]"
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLogoutSheet(false);
                      jumpTo("auth");
                    }}
                    className="h-11 rounded-xl bg-[#df1c41] text-sm font-semibold text-white"
                  >
                    Yes, Logout
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MobileShell>
  );
}

export function EditProfileScreen() {
  const { theme, user, updateUser, goBack, showToast } = useApp();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const isDark = theme === "dark";

  const field = `h-[48px] w-full rounded-xl border px-4 text-sm outline-none focus:border-[#793de2] ${
    isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
  }`;

  return (
    <MobileShell>
      <ScreenHeader title="Edit Profile" />
      <div className="flex h-[calc(100%-60px)] flex-col justify-between px-5 pb-6">
        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-1 block text-xs text-[#666d80]">Full Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className={field} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#666d80]">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#666d80]">Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className={field} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            updateUser({ name, email, phone });
            showToast("Profile updated");
            goBack();
          }}
          className="h-[52px] w-full rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Save Profile
        </button>
      </div>
    </MobileShell>
  );
}

export function ProfileNotificationsScreen() {
  const { theme, notifPrefs, setNotifPrefs } = useApp();
  const isDark = theme === "dark";

  const rows: { key: keyof typeof notifPrefs; label: string; desc: string }[] = [
    { key: "transactions", label: "Transaction Alerts", desc: "Instant push on send or receive" },
    { key: "security", label: "Security Warnings", desc: "Login & PIN change alerts" },
    { key: "billReminders", label: "Bill Reminders", desc: "Upcoming utility payment alerts" },
    { key: "promotions", label: "Rewards & Offers", desc: "Cashback & partner perks" },
  ];

  return (
    <MobileShell>
      <ScreenHeader title="Notification Settings" />
      <div className="flex flex-col gap-3 px-5">
        {rows.map((r) => {
          const val = notifPrefs[r.key];
          return (
            <div
              key={r.key}
              className={`flex items-center justify-between rounded-2xl border p-4 ${
                isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white"
              }`}
            >
              <div>
                <div className="text-sm font-semibold">{r.label}</div>
                <div className="text-xs text-[#666d80]">{r.desc}</div>
              </div>
              <button
                type="button"
                onClick={() => setNotifPrefs((p) => ({ ...p, [r.key]: !p[r.key] }))}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  val ? "bg-[#793de2]" : "bg-[#c1c7d0]"
                }`}
              >
                <span
                  className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform ${
                    val ? "left-[22px]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </MobileShell>
  );
}

export function ProfileSecurityScreen() {
  const { theme, biometricEnabled, setBiometricEnabled, navigate } = useApp();
  const isDark = theme === "dark";

  return (
    <MobileShell>
      <ScreenHeader title="Security" />
      <div className="flex flex-col gap-3 px-5">
        <div
          className={`flex items-center justify-between rounded-2xl border p-4 ${
            isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white"
          }`}
        >
          <div>
            <div className="text-sm font-semibold">Biometric Face ID</div>
            <div className="text-xs text-[#666d80]">Require Face ID for sign-in</div>
          </div>
          <button
            type="button"
            onClick={() => setBiometricEnabled(!biometricEnabled)}
            className={`relative h-6 w-11 rounded-full transition-colors ${
              biometricEnabled ? "bg-[#793de2]" : "bg-[#c1c7d0]"
            }`}
          >
            <span
              className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform ${
                biometricEnabled ? "left-[22px]" : "left-0.5"
              }`}
            />
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate("kyc-create-pin")}
          className={`flex items-center justify-between rounded-2xl border p-4 text-left ${
            isDark ? "border-[#383b4e] bg-[#252634]" : "border-[#dfe1e7] bg-white"
          }`}
        >
          <span className="text-sm font-semibold">Change Security PIN</span>
          <ChevronRight className="size-4 text-[#666d80]" />
        </button>
      </div>
    </MobileShell>
  );
}

export function ProfileContactScreen() {
  const { theme, showToast, goBack } = useApp();
  const [msg, setMsg] = useState("");
  const isDark = theme === "dark";

  return (
    <MobileShell>
      <ScreenHeader title="Contact Us" />
      <div className="flex flex-col gap-4 px-5">
        <p className="text-sm text-[#666d80]">
          Have a question about your cards or transfers? Send our 24/7 support team a message.
        </p>
        <textarea
          rows={5}
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="How can we help you today?"
          className={`w-full rounded-2xl border p-4 text-sm outline-none focus:border-[#793de2] ${
            isDark ? "border-[#383b4e] bg-[#252634] text-white" : "border-[#dfe1e7] bg-white"
          }`}
        />
        <button
          type="button"
          onClick={() => {
            showToast("Support ticket submitted");
            goBack();
          }}
          className="h-[52px] w-full rounded-xl bg-[#793de2] text-[16px] font-semibold text-white"
        >
          Send Message
        </button>
      </div>
    </MobileShell>
  );
}
