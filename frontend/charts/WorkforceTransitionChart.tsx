"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import GlassCard from "@/components/GlassCard";
import data from "@/assets/data/workforceTransition.json";

export default function WorkforceTransitionChart() {
  return (
    <GlassCard title="Workforce Transition Analytics" className="animate-slideInUp">
      <p className="mb-3 text-sm text-[var(--text-dim)]">Transition trend from conventional energy sectors into geothermal operations (thousand workers).</p>
      <div className="h-[300px]">
        <ResponsiveContainer height="100%" width="100%">
          <BarChart data={data}>
            <CartesianGrid stroke="rgba(143,176,209,0.2)" strokeDasharray="3 3" />
            <XAxis dataKey="sector" stroke="#8fb0d1" />
            <YAxis stroke="#8fb0d1" />
            <Tooltip
              contentStyle={{ background: "#081528", border: "1px solid rgba(48,213,255,0.4)", borderRadius: "12px" }}
            />
            <Legend />
            <Bar dataKey="current" fill="#57b4ff" name="Current Workforce" radius={[8, 8, 0, 0]} />
            <Bar dataKey="transitioned" fill="#8effb6" name="Reskilled for Geothermal" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
