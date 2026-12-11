"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Image as ImageIcon, QrCode, Zap, ZapOff } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { MobileShell, ScreenHeader } from "@/components/ui/MobileShell";

export function ScanQrScreen() {
  const { recipients, cards, setPendingTransfer, setPendingBill, navigate, showToast } = useApp();
  const [flash, setFlash] = useState(false);

  const handleMerchantScan = () => {
    setPendingTransfer({
      recipient: recipients[0],
      amount: 24.5,
      note: "Blue Bottle Coffee · QR Pay",
      cardId: cards[0].id,
      kind: "qr",
    });
    showToast("Merchant QR detected");
    navigate("transfer-confirm");
  };

  const handleBillScan = () => {
    setPendingBill({
      provider: "Pacific Power Co.",
      customerId: "ELC-8840-2910",
      amount: 142.5,
      cardId: cards[0].id,
      serviceName: "Electricity Bill",
    });
    showToast("Electricity QR bill detected");
    navigate("pay-bill-confirm");
  };

  return (
    <MobileShell darkStatusBar customBgClass="bg-[#12131c] text-white">
      <ScreenHeader lightText />
      <div className="flex h-[calc(100%-60px)] flex-col items-center justify-between px-5 pb-7 text-center">
        <div>
          <h1 className="text-[28px] font-semibold tracking-tight text-white">
            Scan and Pay Now
          </h1>
          <p className="mt-1.5 text-sm text-white/70">
            Please point the camera at the QR Code
          </p>
        </div>

        {/* Animated QR Scanner Target */}
        <div className="relative flex size-[260px] items-center justify-center rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/15">
          {/* Corner Brackets */}
          <span className="absolute left-3 top-3 size-8 rounded-tl-xl border-l-4 border-t-4 border-[#793de2]" />
          <span className="absolute right-3 top-3 size-8 rounded-tr-xl border-r-4 border-t-4 border-[#793de2]" />
          <span className="absolute bottom-3 left-3 size-8 rounded-bl-xl border-b-4 border-l-4 border-[#793de2]" />
          <span className="absolute bottom-3 right-3 size-8 rounded-br-xl border-b-4 border-r-4 border-[#793de2]" />

          <QrCode className="size-40 text-white/85" strokeWidth={1.2} />

          {/* Laser Scan Beam */}
          <motion.div
            animate={{ y: [-95, 95, -95] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-6 h-0.5 bg-gradient-to-r from-transparent via-[#40c4aa] to-transparent shadow-[0_0_16px_#40c4aa]"
          />
        </div>

        {/* Interactive Demo Presets for Portfolio Showcase */}
        <div className="flex w-full flex-col gap-3">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleMerchantScan}
              className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white transition hover:bg-white/20"
            >
              Simulate Merchant QR
            </button>
            <button
              type="button"
              onClick={handleBillScan}
              className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white transition hover:bg-white/20"
            >
              Simulate Utility QR
            </button>
          </div>

          <div className="mt-1 flex items-center justify-center gap-8">
            <button
              type="button"
              onClick={handleMerchantScan}
              aria-label="Choose from gallery"
              className="flex size-12 items-center justify-center rounded-full bg-[#36394a] text-white transition hover:bg-[#464a5e]"
            >
              <ImageIcon className="size-5" />
            </button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={handleMerchantScan}
              aria-label="Capture QR"
              className="flex size-[68px] items-center justify-center rounded-full border-4 border-white/30 bg-[#793de2] text-white shadow-[0_0_25px_rgba(121,61,226,0.65)]"
            >
              <QrCode className="size-7" />
            </motion.button>

            <button
              type="button"
              onClick={() => setFlash((v) => !v)}
              aria-label="Toggle flash"
              className={`flex size-12 items-center justify-center rounded-full transition ${
                flash ? "bg-amber-400 text-black" : "bg-[#36394a] text-white"
              }`}
            >
              {flash ? <Zap className="size-5" /> : <ZapOff className="size-5" />}
            </button>
          </div>
        </div>
      </div>
    </MobileShell>
  );
}
