import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vaultly — FinPlan Mobile App Prototype",
  description:
    "Interactive production-ready portfolio prototype of Vaultly (FinPlan) personal finance mobile app — featuring animated KPIs, interactive charts, biometric KYC, QR payments, and virtual card management.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#793de2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased selection:bg-[#793de2]/20 selection:text-[#793de2]">
        {children}
      </body>
    </html>
  );
}
