"use client";

import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import GlassCard from "@/components/GlassCard";
import sites from "@/assets/data/geothermalSites.json";

export default function GeothermalMap() {
  return (
    <GlassCard title="Interactive World Geothermal Heatmap" className="animate-slideInUp">
      <p className="mb-4 text-sm text-[var(--text-dim)]">
        Dynamic geothermal signatures with AI viability scoring. Highlighted Indian corridors are calibrated for pilot development.
      </p>
      <div className="h-[440px] overflow-hidden rounded-xl border border-white/10">
        <MapContainer center={[20, 78]} zoom={2} className="h-full w-full" scrollWheelZoom>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {sites.map((site) => (
            <CircleMarker
              center={[site.lat, site.lng]}
              key={site.name}
              pathOptions={{
                color: site.country === "India" ? "#8effb6" : "#30d5ff",
                fillColor: site.country === "India" ? "#8effb6" : "#30d5ff",
                fillOpacity: 0.4
              }}
              radius={Math.max(8, site.heatMW / 120)}
            >
              <Popup>
                <div>
                  <strong>{site.name}</strong>
                  <p>{site.country} - {site.region}</p>
                  <p>Thermal capacity: {site.heatMW} MW</p>
                  <p>AI score: {site.aiScore}/100</p>
                  <p>Risk profile: {site.risk}</p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full border border-greenPulse/50 px-3 py-1 text-greenPulse">India priority zone</span>
        <span className="rounded-full border border-cyanGlow/50 px-3 py-1 text-cyanGlow">Global monitored field</span>
      </div>
    </GlassCard>
  );
}
