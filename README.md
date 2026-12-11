# Vaultly — FinPlan Mobile App Prototype

An interactive, production-ready portfolio prototype of **Vaultly (FinPlan)** — a personal finance and digital banking mobile app translated from Figma into Next.js, TypeScript, Tailwind CSS, and Framer Motion.

**Live Demo:** [https://vaultly-finplan-showcase.vercel.app](https://vaultly-finplan-showcase.vercel.app)

---

## Highlights

- **iPhone 16 / 17 Showcase Frame (`1440×1080` Desktop Stage):** Renders inside a multi-layered titanium chassis with dual-lens Dynamic Island camera on desktop, auto-scaling to fit laptop screens without clipping and going full-bleed on mobile devices.
- **Interactive Bottom Flow Dock:** Jump straight to any of the 9 user-journey stages (`01 Onboarding` through `09 Profile`), toggle **Light / Dark Mode**, inspect live balance telemetry, or reset demo state at any time.
- **Animated KPIs & Interactive Charts:** Smooth `tabular-nums` count-up counters, an animated SVG spline area chart (`Weekly` / `Monthly` / `Yearly`) with scrub/hover tooltips, and a floating 5-tab bottom bar with spring-animated transitions.
- **Full End-to-End Fintech Flows:**
  1. **Splash & Onboarding:** Brand reveal + 3-step interactive onboarding carousel.
  2. **Authentication & Recovery:** Email/Phone sign-in, registration, and 4-step OTP password reset.
  3. **KYC & Biometrics:** Country selection, animated ID card scanner, profile setup, 4-digit PIN pad, Touch ID enrollment, and live Face Recognition scan.
  4. **Home Dashboard:** Notched purple gradient balance card with hide/reveal toggle, Quick Actions (`Send`, `Receive`, `In & Out`, `More`), Quick Transfers, Notifications, and All Services.
  5. **Statistics & Activity:** Interactive spline spending chart, Income/Expense KPI cards, and filterable transaction history.
  6. **Send Money, Request & Pay Bills:** Animated recipient picker, amount presets with live remaining balance preview, transfer bridge confirmation, PIN processing overlay, particle-burst celebration modal, and payment receipt.
  7. **QR Scanner & Virtual Cards:** Animated QR code scanner with demo merchant/utility presets, purple & gold VISA cards, revealable card details, freeze/contactless/online toggles, spending/ATM limit sliders, and virtual card creation.
  8. **Profile & Settings:** Edit profile, notification preferences, language selector sheet, security settings, Light/Dark theme switch, and logout confirmation.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion (`framer-motion`)
- **Icons:** Lucide React + exported Figma SVG/PNG assets (`public/assets/figma/`)
- **Deployment:** Vercel

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npx tsc --noEmit
npm run build
npm run start
```
