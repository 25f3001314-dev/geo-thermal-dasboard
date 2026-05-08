"use client";

import { useEffect, useState } from "react";

type AnimatedCounterProps = {
  value: number;
  durationMs?: number;
  decimals?: number;
  suffix?: string;
};

export default function AnimatedCounter({
  value,
  durationMs = 1200,
  decimals = 0,
  suffix = ""
}: AnimatedCounterProps) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let raf = 0;
    let start = 0;

    const step = (timestamp: number) => {
      if (!start) {
        start = timestamp;
      }
      const progress = Math.min((timestamp - start) / durationMs, 1);
      setDisplay(value * progress);
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, durationMs]);

  return <span>{display.toFixed(decimals)}{suffix}</span>;
}
