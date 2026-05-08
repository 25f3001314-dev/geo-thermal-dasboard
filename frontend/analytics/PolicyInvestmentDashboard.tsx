import GlassCard from "@/components/GlassCard";

const policySignals = [
  {
    title: "India Geothermal Mission",
    value: "Priority",
    note: "National pilot financing window expanded to 2028."
  },
  {
    title: "Grid Integration Readiness",
    value: "84/100",
    note: "Improved baseload balancing in mixed renewable states."
  },
  {
    title: "Private Capital Velocity",
    value: "$6.8B",
    note: "YoY clean heat investment growth in Asia-Pacific."
  }
];

export default function PolicyInvestmentDashboard() {
  return (
    <GlassCard title="Climate Policy Intelligence Dashboard" className="animate-slideInUp">
      <div className="space-y-3 text-sm">
        {policySignals.map((signal) => (
          <div className="rounded-xl border border-white/10 bg-black/20 p-3" key={signal.title}>
            <p className="text-xs uppercase tracking-[0.12em] text-[var(--text-dim)]">{signal.title}</p>
            <p className="mt-1 font-[var(--font-display)] text-xl text-cyanGlow">{signal.value}</p>
            <p className="mt-1 text-xs text-[var(--text-dim)]">{signal.note}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
