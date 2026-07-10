import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/ModulePage";
export const Route = createFileRoute("/industrial")({
  head: () => ({ meta: [{ title: "Industrial Systems — MeshIntellab" }] }),
  component: () => <ModulePage
    eyebrow="Domain" title="Industrial Infrastructure"
    description="Facility monitoring, machine analytics, predictive maintenance, asset tracking"
    kpis={[
      { label: "Facilities online", value: "42", delta: "100%", trend: "up", icon: "Factory" },
      { label: "OEE", value: "86.2%", delta: "+2.1%", trend: "up", icon: "Gauge" },
      { label: "Unplanned downtime", value: "0.7%", delta: "-0.3%", trend: "up", icon: "Timer" },
      { label: "Safety score", value: "A+", delta: "stable", trend: "flat", icon: "ShieldCheck" },
    ]}
    leftChart="line" rightChart="bar"
    features={[
      { title: "Facility monitoring", metric: "42 sites", detail: "Realtime telemetry from PLCs, SCADA and edge sensors." },
      { title: "Machine analytics", metric: "1,840 assets", detail: "Vibration, thermal and acoustic models per asset." },
      { title: "Predictive maintenance", metric: "92% recall", detail: "Failure prediction recall on bearings, motors, valves." },
      { title: "Asset tracking", metric: "RFID + GPS", detail: "Live location for tools, parts, vehicles and personnel." },
      { title: "Industrial risk", metric: "Low", detail: "Composite risk across safety, environmental, operational vectors." },
      { title: "Operational efficiency", metric: "+9.4%", detail: "YoY efficiency gain across throughput and yield metrics." },
    ]}
  />,
});