"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import { CHART_DATA, ChartPeriod } from "@/data/mockData";
import { useApp } from "@/context/AppContext";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { MobileShell, ScreenHeader } from "@/components/ui/MobileShell";
import { TransactionIcon } from "@/components/ui/TransactionIcon";

function buildSmoothPath(pts: { x: number; y: number }[]) {
  if (pts.length === 0) return "";
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i === 0 ? i : i - 1];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2 < pts.length ? i + 2 : i + 1];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

export function ActivityScreen() {
  const { theme, transactions, navigate, setLastReceipt } = useApp();
  const [period, setPeriod] = useState<ChartPeriod>("Monthly");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(CHART_DATA.Monthly.defaultIndex);

  const isDark = theme === "dark";
  const dataset = CHART_DATA[period];
  const points = dataset.points;

  const chartW = 335;
  const chartH = 175;
  const padX = 24;
  const padTop = 36;
  const padBottom = 26;

  const coords = useMemo(() => {
    const maxVal = Math.max(...points.map((p) => p.spending)) * 1.15;
    const minVal = Math.min(...points.map((p) => p.spending)) * 0.65;
    const span = Math.max(1, maxVal - minVal);
    return points.map((p, idx) => {
      const x = padX + (idx * (chartW - padX * 2)) / (points.length - 1);
      const y =
        padTop +
        (1 - (p.spending - minVal) / span) * (chartH - padTop - padBottom);
      return { ...p, x, y };
    });
  }, [points]);

  const linePath = useMemo(() => buildSmoothPath(coords), [coords]);
  const areaPath = useMemo(() => {
    if (coords.length === 0) return "";
    const last = coords[coords.length - 1];
    const first = coords[0];
    return `${linePath} L ${last.x} ${chartH - padBottom} L ${first.x} ${chartH - padBottom} Z`;
  }, [linePath, coords]);

  const activePoint = coords[Math.min(activeIndex, coords.length - 1)];

  return (
    <MobileShell activeTab="activity">
      <div className="flex flex-col gap-5 px-5 pb-28 pt-2">
        {/* Title */}
        <h1
          className={`text-center text-[22px] font-semibold tracking-tight ${
            isDark ? "text-white" : "text-black"
          }`}
        >
          Statistics
        </h1>

        {/* Total Spending + Period Dropdown */}
        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-[13px] text-[#666d80]">Total Spending</p>
            <AnimatedCounter
              value={dataset.totalSpending}
              className={`text-[24px] font-semibold tracking-tight ${
                isDark ? "text-white" : "text-black"
              }`}
            />
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className={`flex h-8 items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition ${
                isDark
                  ? "border-[#383b4e] bg-[#252634] text-white"
                  : "border-[#c1c7d0] bg-white text-black shadow-xs"
              }`}
            >
              <span>{period}</span>
              <ChevronDown className="size-3.5" />
            </button>

            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 4, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`absolute right-0 top-10 z-30 w-28 overflow-hidden rounded-xl border shadow-lg ${
                  isDark
                    ? "border-[#383b4e] bg-[#252634] text-white"
                    : "border-[#dfe1e7] bg-white text-black"
                }`}
              >
                {(["Weekly", "Monthly", "Yearly"] as ChartPeriod[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setPeriod(p);
                      setActiveIndex(CHART_DATA[p].defaultIndex);
                      setMenuOpen(false);
                    }}
                    className={`block w-full px-3.5 py-2 text-left text-xs font-medium transition ${
                      p === period
                        ? "bg-[#793de2] text-white"
                        : isDark
                          ? "hover:bg-[#2f3142]"
                          : "hover:bg-[#f8f6fc]"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </div>

        {/* Interactive Spline Area Chart */}
        <div className="relative select-none pt-3">
          {/* Floating Tooltip */}
          <motion.div
            key={`${period}-${activeIndex}`}
            initial={{ opacity: 0, y: 4, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            style={{
              left: `${(activePoint.x / chartW) * 100}%`,
              top: `${Math.max(0, activePoint.y - 40)}px`,
            }}
            className="pointer-events-none absolute z-20 -translate-x-1/2"
          >
            <div className="relative rounded-lg bg-[#666d80] px-3 py-1.5 text-xs font-semibold text-white shadow-md">
              <span className="tabular-nums">${activePoint.spending.toFixed(2)}</span>
              <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-[#666d80]" />
            </div>
          </motion.div>

          <svg
            viewBox={`0 0 ${chartW} ${chartH}`}
            className="h-[195px] w-full overflow-visible"
          >
            <defs>
              <linearGradient id="spendingAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff4d4d" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#ff4d4d" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="activeColGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff4d4d" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#ff4d4d" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Active vertical gradient beam */}
            <motion.rect
              key={`beam-${activeIndex}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              x={activePoint.x - 18}
              y={activePoint.y - 12}
              width={36}
              height={chartH - padBottom - activePoint.y + 12}
              rx={8}
              fill="url(#activeColGrad)"
            />

            {/* Tiny upward caret ticks inside the active beam matching Figma */}
            {[0.25, 0.45, 0.65, 0.85].map((t, i) => {
              const ty = activePoint.y + 16 + t * (chartH - padBottom - activePoint.y - 24);
              return (
                <polygon
                  key={i}
                  points={`${activePoint.x},${ty - 3} ${activePoint.x - 3},${ty + 2} ${activePoint.x + 3},${ty + 2}`}
                  fill="#ffffff"
                  opacity={0.75}
                />
              );
            })}

            {/* Area fill */}
            <motion.path
              key={`area-${period}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              d={areaPath}
              fill="url(#spendingAreaGrad)"
            />

            {/* Animated spline curve */}
            <motion.path
              key={`line-${period}`}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              d={linePath}
              fill="none"
              stroke="#ff4d4d"
              strokeWidth={2.5}
              strokeLinecap="round"
            />

            {/* Active node indicator */}
            <motion.circle
              cx={activePoint.x}
              cy={activePoint.y}
              r={7}
              fill="#ff4d4d"
              animate={{ cx: activePoint.x, cy: activePoint.y }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
            />
            <motion.circle
              cx={activePoint.x}
              cy={activePoint.y}
              r={3.5}
              fill="#ffffff"
              animate={{ cx: activePoint.x, cy: activePoint.y }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
            />

            {/* Interactive touch targets & month labels */}
            {coords.map((pt, idx) => {
              const isSel = idx === activeIndex;
              return (
                <g
                  key={pt.label}
                  className="cursor-pointer"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <rect
                    x={pt.x - 22}
                    y={0}
                    width={44}
                    height={chartH}
                    fill="transparent"
                  />
                  <text
                    x={pt.x}
                    y={chartH - 4}
                    textAnchor="middle"
                    fontSize={11}
                    fontWeight={isSel ? 600 : 400}
                    fill={isSel ? (isDark ? "#ffffff" : "#000000") : "#666d80"}
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Income & Expense KPI Summary */}
        <div className="grid grid-cols-2 gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("all-transactions")}
            className={`flex items-center gap-3 rounded-2xl p-3 text-left ${
              isDark ? "bg-[#252634]" : "bg-white shadow-xs"
            }`}
          >
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#c6ede5]/70 text-[#40c4aa] dark:bg-[#40c4aa]/15">
              <ArrowDownLeft className="size-5" />
            </div>
            <div>
              <p className="text-[11px] text-[#666d80]">Income</p>
              <AnimatedCounter
                value={dataset.income}
                className={`text-[15px] font-semibold ${isDark ? "text-white" : "text-black"}`}
              />
            </div>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("all-transactions")}
            className={`flex items-center gap-3 rounded-2xl p-3 text-left ${
              isDark ? "bg-[#252634]" : "bg-white shadow-xs"
            }`}
          >
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#fad2bc]/60 text-[#df1c41] dark:bg-[#df1c41]/15">
              <ArrowUpRight className="size-5" />
            </div>
            <div>
              <p className="text-[11px] text-[#666d80]">Expense</p>
              <AnimatedCounter
                value={dataset.expense}
                className={`text-[15px] font-semibold ${isDark ? "text-white" : "text-black"}`}
              />
            </div>
          </motion.button>
        </div>

        {/* Recent Transactions */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className={`text-[16px] font-semibold ${isDark ? "text-white" : "text-black"}`}>
              Recent Transactions
            </h2>
            <button
              type="button"
              onClick={() => navigate("all-transactions")}
              className="flex items-center gap-0.5 text-xs font-semibold text-[#793de2]"
            >
              <span>See All</span>
              <ChevronRight className="size-3.5" />
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            {transactions.slice(0, 3).map((tx) => (
              <button
                key={tx.id}
                type="button"
                onClick={() => {
                  setLastReceipt(tx);
                  navigate("transfer-receipt");
                }}
                className={`flex items-center justify-between rounded-2xl p-3 text-left transition ${
                  isDark ? "bg-[#252634]" : "bg-white shadow-xs"
                }`}
              >
                <div className="flex items-center gap-3">
                  <TransactionIcon iconType={tx.iconType} isDark={isDark} />
                  <div>
                    <div
                      className={`text-[14px] font-semibold ${
                        isDark ? "text-white" : "text-black"
                      }`}
                    >
                      {tx.title}
                    </div>
                    <div className="text-[12px] text-[#666d80]">{tx.timeAgo}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`text-[14px] font-semibold tabular-nums ${
                      tx.type === "income" ? "text-[#40c4aa]" : "text-[#df1c41]"
                    }`}
                  >
                    ${tx.amount.toFixed(2)}
                  </div>
                  <div className="text-[11px] text-[#666d80]">{tx.subtitle}</div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </MobileShell>
  );
}

export function AllTransactionsScreen() {
  const { theme, transactions, setLastReceipt, navigate } = useApp();
  const [tab, setTab] = useState<"income" | "expense">("income");
  const isDark = theme === "dark";

  const filtered = transactions.filter((t) => t.type === tab);

  return (
    <MobileShell>
      <ScreenHeader title="All Transactions" />
      <div className="flex flex-col gap-4 px-5 pb-8">
        <div
          className={`grid grid-cols-2 rounded-xl p-1 ${
            isDark ? "bg-[#252634]" : "bg-[#eceff3]"
          }`}
        >
          {(["income", "expense"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-lg py-2 text-xs font-semibold capitalize transition ${
                tab === t ? "bg-[#793de2] text-white shadow-sm" : "text-[#666d80]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2.5">
          {filtered.map((tx) => (
            <motion.button
              key={tx.id}
              type="button"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => {
                setLastReceipt(tx);
                navigate("transfer-receipt");
              }}
              className={`flex items-center justify-between rounded-2xl p-3.5 text-left ${
                isDark ? "bg-[#252634]" : "bg-white shadow-xs"
              }`}
            >
              <div className="flex items-center gap-3">
                <TransactionIcon iconType={tx.iconType} isDark={isDark} />
                <div>
                  <div className={`text-sm font-semibold ${isDark ? "text-white" : "text-black"}`}>
                    {tx.title}
                  </div>
                  <div className="text-xs text-[#666d80]">{tx.date}</div>
                </div>
              </div>
              <div className="text-right">
                <div
                  className={`text-sm font-semibold tabular-nums ${
                    tx.type === "income" ? "text-[#40c4aa]" : "text-[#df1c41]"
                  }`}
                >
                  {tx.type === "income" ? "+" : "-"}${tx.amount.toFixed(2)}
                </div>
                <div className="text-[11px] text-[#666d80]">{tx.subtitle}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </MobileShell>
  );
}
