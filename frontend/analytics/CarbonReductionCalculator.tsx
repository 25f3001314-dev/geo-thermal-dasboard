"use client";

import { useMemo, useState } from "react";
import GlassCard from "@/components/GlassCard";

export default function CarbonReductionCalculator() {
  const [capacity, setCapacity] = useState(250);
  const [gridFactor, setGridFactor] = useState(0.72);

  const annualReduction = useMemo(() => {
    const generationMWh = capacity * 8760 * 0.9;
    const tonnes = generationMWh * gridFactor;
    return tonnes / 1000000;
  }, [capacity, gridFactor]);

  return (
    <GlassCard title="Carbon Reduction Calculator" className="animate-slideInUp">
      <div className="space-y-4 text-sm">
        <label className="block">
          <span className="mb-1 block text-[var(--text-dim)]">Planned geothermal capacity (MW)</span>
          <input
            className="w-full rounded-lg border border-cyanGlow/30 bg-black/30 px-3 py-2 outline-none focus:border-cyanGlow"
            max={5000}
            min={10}
            onChange={(event) => setCapacity(Number(event.target.value))}
            type="number"
            value={capacity}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-[var(--text-dim)]">Grid carbon intensity (tCO2/MWh)</span>
          <input
            className="w-full rounded-lg border border-cyanGlow/30 bg-black/30 px-3 py-2 outline-none focus:border-cyanGlow"
            max={1.2}
            min={0.2}
            onChange={(event) => setGridFactor(Number(event.target.value))}
            step={0.01}
            type="number"
            value={gridFactor}
          />
        </label>
      </div>
      <div className="mt-4 rounded-xl border border-greenPulse/40 bg-greenPulse/10 p-3 text-sm">
        <p className="text-[var(--text-dim)]">Estimated annual reduction</p>
        <p className="font-[var(--font-display)] text-2xl text-greenPulse">{annualReduction.toFixed(2)} MtCO2</p>
      </div>
    </GlassCard>
  );
}
