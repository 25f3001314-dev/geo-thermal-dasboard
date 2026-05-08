import AnimatedCounter from "@/components/AnimatedCounter";
import GlassCard from "@/components/GlassCard";

type MetricCardProps = {
  label: string;
  value: number;
  unit?: string;
  decimals?: number;
  insight: string;
};

export default function MetricCard({ label, value, unit = "", decimals = 0, insight }: MetricCardProps) {
  return (
    <GlassCard className="transition duration-300 hover:shadow-neon hover:-translate-y-0.5">
      <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-dim)]">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-cyanGlow">
        <AnimatedCounter value={value} decimals={decimals} suffix={unit} />
      </p>
      <p className="mt-3 text-xs text-[var(--text-dim)]">{insight}</p>
    </GlassCard>
  );
}
