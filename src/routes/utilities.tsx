import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/ModulePage";
export const Route = createFileRoute("/utilities")({
  head: () => ({ meta: [{ title: "Utilities — MeshIntellab" }] }),
  component: () => <ModulePage
    eyebrow="Domain" title="Utilities Management"
    description="Water, waste, consumption analytics, leak detection, predictive maintenance"
    kpis={[
      { label: "Water served", value: "412 ML", delta: "today", trend: "flat", icon: "Droplets" },
      { label: "Leaks detected", value: "11", delta: "auto-isolated", trend: "up", icon: "AlertTriangle" },
      { label: "Waste diverted", value: "62%", delta: "+4%", trend: "up", icon: "Recycle" },
      { label: "Asset health", value: "97.1%", delta: "+0.4%", trend: "up", icon: "Activity" },
    ]}
    leftChart="area" rightChart="bar"
    features={[
      { title: "Water systems", metric: "98.4%", detail: "Network pressure within nominal band across districts." },
      { title: "Waste management", metric: "62% diverted", detail: "Diversion from landfill via dynamic routing and sorting." },
      { title: "Utility health", metric: "97.1%", detail: "Composite score across pipes, pumps, treatment and storage." },
      { title: "Consumption", metric: "1.2B reads", detail: "Smart meter reads ingested and modeled daily." },
      { title: "Leak detection", metric: "11 active", detail: "Auto-detected leaks with location estimates and isolation actions." },
      { title: "Predictive maintenance", metric: "82 scheduled", detail: "Maintenance windows scheduled by Predictive Engine v4." },
    ]}
  />,
});