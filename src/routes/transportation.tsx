import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/ModulePage";
export const Route = createFileRoute("/transportation")({
  head: () => ({ meta: [{ title: "Transportation — MeshIntellab" }] }),
  component: () => <ModulePage
    eyebrow="Domain" title="Transportation Network"
    description="Traffic, routing, fleet tracking, transit analytics, congestion, incidents"
    kpis={[
      { label: "Active vehicles", value: "84,210", delta: "+2.1%", trend: "up", icon: "TrainFront" },
      { label: "Avg speed", value: "38 km/h", delta: "+6%", trend: "up", icon: "Gauge" },
      { label: "Incidents", value: "9", delta: "-3", trend: "up", icon: "AlertTriangle" },
      { label: "Transit OTP", value: "94.6%", delta: "+1.2%", trend: "up", icon: "Clock" },
    ]}
    leftChart="area" rightChart="bar"
    features={[
      { title: "Traffic monitoring", metric: "412 intersections", detail: "AI-coordinated signal control with realtime adaptation." },
      { title: "Route optimization", metric: "+18% throughput", detail: "Continuous re-optimization across primary corridors." },
      { title: "Fleet tracking", metric: "12,840 assets", detail: "Buses, taxis, micromobility and emergency vehicles." },
      { title: "Transit analytics", metric: "1.4M trips/day", detail: "End-to-end trip analytics across multimodal network." },
      { title: "Congestion forecast", metric: "30-min horizon", detail: "Rolling congestion forecast updated every 60 seconds." },
      { title: "Incident detection", metric: "42 sec MTTD", detail: "Median time-to-detect for road incidents from vision and telemetry." },
    ]}
  />,
});