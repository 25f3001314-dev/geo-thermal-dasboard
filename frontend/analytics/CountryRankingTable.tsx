import GlassCard from "@/components/GlassCard";
import rankings from "@/assets/data/countryRankings.json";

export default function CountryRankingTable() {
  return (
    <GlassCard title="Country Geothermal Ranking System" className="animate-slideInUp">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-xs uppercase tracking-[0.12em] text-[var(--text-dim)]">
              <th className="py-2">Country</th>
              <th className="py-2">Capacity (GW)</th>
              <th className="py-2">CO2 Saved</th>
              <th className="py-2">AI Readiness</th>
              <th className="py-2">Investment</th>
            </tr>
          </thead>
          <tbody>
            {rankings.map((row) => (
              <tr className="border-b border-white/5 transition hover:bg-cyanGlow/5" key={row.country}>
                <td className="py-3 font-medium text-white">{row.country}</td>
                <td className="py-3 text-[var(--text-dim)]">{row.capacityGW}</td>
                <td className="py-3 text-[var(--text-dim)]">{row.co2SavingsMt} Mt</td>
                <td className="py-3">
                  <span className="rounded-full border border-cyanGlow/40 px-2 py-1 text-xs text-cyanGlow">{row.aiReadiness}/100</span>
                </td>
                <td className="py-3 text-[var(--text-dim)]">{row.investment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
