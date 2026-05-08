"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import GlassCard from "@/components/GlassCard";
import data from "@/assets/data/investmentPolicy.json";

export default function InvestmentPolicyChart() {
  return (
    <GlassCard title="Policy & Investment Dashboard" className="animate-slideInUp">
      <p className="mb-3 text-sm text-[var(--text-dim)]">Climate policy confidence and geothermal capital flow over time.</p>
      <div className="h-[300px]">
        <ResponsiveContainer height="100%" width="100%">
          <ComposedChart data={data}>
            <CartesianGrid stroke="rgba(143,176,209,0.2)" strokeDasharray="3 3" />
            <XAxis dataKey="quarter" stroke="#8fb0d1" />
            <YAxis stroke="#8fb0d1" yAxisId="left" />
            <YAxis orientation="right" stroke="#8effb6" yAxisId="right" />
            <Tooltip
              contentStyle={{ background: "#081528", border: "1px solid rgba(48,213,255,0.4)", borderRadius: "12px" }}
            />
            <Area dataKey="investmentBillion" fill="#143766" fillOpacity={0.5} stroke="#30d5ff" yAxisId="right" />
            <Line dataKey="policyScore" stroke="#8effb6" strokeWidth={3} yAxisId="left" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
