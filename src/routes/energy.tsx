import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/ModulePage";
export const Route = createFileRoute("/energy")({
  head: () => ({ meta: [{ title: "Energy Systems — MeshIntellab" }] }),
  component: () => <ModulePage
    eyebrow="Domain" title="Energy Systems"
    description="Grid monitoring, load balancing, forecasting, renewables, carbon reduction"
    kpis={[
      { label: "Grid load", value: "62.4%", delta: "stable", trend: "flat", icon: "Zap" },
      { label: "Renewables", value: "74%", delta: "+3%", trend: "up", icon: "Sun" },
      { label: "CO2 avoided 24h", value: "412 t", delta: "+8%", trend: "up", icon: "Leaf" },
      { label: "Outages", value: "0", delta: "30d", trend: "up", icon: "ShieldCheck" },
    ]}
    leftChart="line" rightChart="area"
    features={[
      { title: "Grid monitoring", metric: "118 substations", detail: "Real-time telemetry across substations and feeders." },
      { title: "Load balancing", metric: "-12% peaks", detail: "AI-coordinated load shifting flattens peaks across the network." },
      { title: "Forecasting", metric: "92.4% conf.", detail: "Day-ahead and intraday forecast confidence by Predictive Engine v4." },
      { title: "Power distribution", metric: "98.9%", detail: "Distribution efficiency after dynamic rerouting." },
      { title: "Renewable tracking", metric: "74%", detail: "Share of generation from solar, wind, hydro and storage." },
      { title: "Carbon reduction", metric: "-18% YoY", detail: "Grid-wide carbon intensity reduction tracked against baseline." },
    ]}
  />,
});