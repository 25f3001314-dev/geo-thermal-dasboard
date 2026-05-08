const menu = [
  "Global Command",
  "Heatmap Orbit",
  "AI Drilling",
  "Carbon Ops",
  "Grid Resilience",
  "Policy Signals",
  "Country Intelligence"
];

export default function Sidebar() {
  return (
    <aside className="hidden h-screen w-72 border-r border-white/10 bg-black/30 px-5 py-7 lg:block">
      <div className="rounded-2xl border border-cyanGlow/30 bg-gradient-to-br from-cobalt/40 to-black/30 p-4 shadow-glass">
        <p className="text-xs uppercase tracking-[0.2em] text-greenPulse">GeoSphere Protocol</p>
        <h1 className="mt-2 font-[var(--font-display)] text-2xl text-cyanGlow">Climate Intelligence OS</h1>
      </div>
      <nav className="mt-8 space-y-2 text-sm">
        {menu.map((item, index) => (
          <button
            className="w-full rounded-xl border border-transparent px-3 py-2 text-left text-[var(--text-dim)] transition hover:border-cyanGlow/40 hover:bg-cyanGlow/10 hover:text-white"
            key={item}
            type="button"
          >
            <span className="mr-2 text-cyanGlow">{String(index + 1).padStart(2, "0")}</span>
            {item}
          </button>
        ))}
      </nav>
      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-[var(--text-dim)]">
        <p className="uppercase tracking-[0.12em] text-cyanGlow">India Focus</p>
        <p className="mt-2 leading-relaxed">
          National geothermal corridors monitored: <span className="text-white">12</span>
        </p>
        <p className="leading-relaxed">
          2030 deployment target: <span className="text-white">1.8 GW</span>
        </p>
      </div>
    </aside>
  );
}
