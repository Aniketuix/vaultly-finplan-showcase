"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  hidden?: boolean;
  className?: string;
}

export function AnimatedCounter({
  value,
  prefix = "$",
  suffix = "",
  decimals = 2,
  duration = 0.85,
  hidden = false,
  className = "",
}: AnimatedCounterProps) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(0);

  useEffect(() => {
    const from = prevRef.current;
    const controls = animate(from, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest),
      onComplete: () => {
        prevRef.current = value;
      },
    });
    return () => controls.stop();
  }, [value, duration]);

  if (hidden) {
    return <span className={`tabular-nums tracking-wider ${className}`}>••••••••</span>;
  }

  const formatted = display.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
