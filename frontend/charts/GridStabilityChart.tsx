"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import GlassCard from "@/components/GlassCard";
import data from "@/assets/data/gridStability.json";

export default function GridStabilityChart() {
  return (
    <GlassCard title="Renewable Baseload Stability Charts" className="animate-slideInUp">
      <p className="mb-3 text-sm text-[var(--text-dim)]">Geothermal shows the highest firmness profile in high-renewable grids.</p>
      <div className="h-[320px]">
        <ResponsiveContainer height="100%" width="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="rgba(143,176,209,0.2)" strokeDasharray="3 3" />
            <XAxis dataKey="year" stroke="#8fb0d1" />
            <YAxis stroke="#8fb0d1" />
            <Tooltip
              contentStyle={{ background: "#081528", border: "1px solid rgba(48,213,255,0.4)", borderRadius: "12px" }}
            />
            <Legend />
            <Line dataKey="solar" name="Solar" stroke="#ffc857" strokeWidth={2} type="monotone" />
            <Line dataKey="wind" name="Wind" stroke="#8fb0d1" strokeWidth={2} type="monotone" />
            <Line dataKey="hydro" name="Hydro" stroke="#57b4ff" strokeWidth={2} type="monotone" />
            <Line dataKey="geothermal" name="Geothermal" stroke="#8effb6" strokeWidth={3} type="monotone" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
