import MetricCard from "@/components/MetricCard";
import stats from "@/assets/data/globalStats.json";

export default function HeroStats() {
  return (
    <section className="animate-slideInUp">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-greenPulse">Planetary Geothermal Monitor</p>
          <h2 className="font-[var(--font-display)] text-3xl md:text-4xl">GeoSphere Protocol Command Deck</h2>
        </div>
        <div className="rounded-xl border border-cyanGlow/30 bg-cyanGlow/5 px-4 py-2 text-xs uppercase tracking-[0.14em] text-cyanGlow">
          Live AI stream: synced 3.4s ago
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <MetricCard
          label="Global geothermal capacity"
          value={stats.globalCapacityGW}
          unit=" GW"
          decimals={1}
          insight="From active baseload geothermal fleets"
        />
        <MetricCard
          label="Estimated CO2 savings"
          value={stats.annualCo2SavingsMt}
          unit=" Mt/y"
          decimals={1}
          insight="Avoided emissions from fossil displacement"
        />
        <MetricCard
          label="Drilling success probability"
          value={stats.averageDrillingSuccess}
          unit="%"
          insight="AI weighted model confidence"
        />
        <MetricCard
          label="Renewable stability index"
          value={stats.renewableStabilityIndex}
          unit="/100"
          insight="Grid firmness under peak demand"
        />
        <MetricCard
          label="Investment readiness score"
          value={stats.investmentReadinessScore}
          unit="/100"
          insight="Policy + capex + risk blended indicator"
        />
      </div>
    </section>
  );
}
