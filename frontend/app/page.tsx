import dynamic from "next/dynamic";
import Sidebar from "@/components/Sidebar";
import HeroStats from "@/dashboard/HeroStats";
import DrillingPredictionPanel from "@/ai-panels/DrillingPredictionPanel";
import CarbonReductionCalculator from "@/analytics/CarbonReductionCalculator";
import GridStabilityChart from "@/charts/GridStabilityChart";
import WorkforceTransitionChart from "@/charts/WorkforceTransitionChart";
import CountryRankingTable from "@/analytics/CountryRankingTable";
import PolicyInvestmentDashboard from "@/analytics/PolicyInvestmentDashboard";
import InvestmentPolicyChart from "@/charts/InvestmentPolicyChart";

const GeothermalMap = dynamic(() => import("@/maps/GeothermalMap"), {
  ssr: false,
  loading: () => (
    <div className="glass-card flex h-[440px] items-center justify-center rounded-2xl text-cyanGlow">
      Initializing planetary thermal map...
    </div>
  )
});

export default function Page() {
  return (
    <main className="flex min-h-screen text-[var(--text-main)]">
      <Sidebar />
      <section className="scroll-skin h-screen flex-1 overflow-y-auto p-4 md:p-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <HeroStats />
          <div className="grid gap-6 xl:grid-cols-3">
            <div className="space-y-6 xl:col-span-2">
              <GeothermalMap />
              <GridStabilityChart />
              <InvestmentPolicyChart />
            </div>
            <div className="space-y-6">
              <DrillingPredictionPanel />
              <CarbonReductionCalculator />
              <PolicyInvestmentDashboard />
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <WorkforceTransitionChart />
            <CountryRankingTable />
          </div>
          <footer className="glass-card mt-2 rounded-2xl px-4 py-3 text-xs text-[var(--text-dim)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p>Privacy-first: this demo uses synthetic data and does not collect personal information.</p>
              <a
                className="font-semibold uppercase tracking-[0.12em] text-cyanGlow hover:text-greenPulse"
                href="/privacy-policy"
              >
                Privacy Policy
              </a>
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}
