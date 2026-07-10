import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/ModulePage";
export const Route = createFileRoute("/smart-city")({
  head: () => ({ meta: [{ title: "Smart City — MeshIntellab" }] }),
  component: () => <ModulePage
    eyebrow="Domain" title="Smart City Intelligence"
    description="Traffic, public services, urban analytics, citizen monitoring, emergency response"
    kpis={[
      { label: "Citizens served", value: "2.4M", delta: "+1.2%", trend: "up", icon: "Users" },
      { label: "Service uptime", value: "99.7%", delta: "+0.1%", trend: "up", icon: "Activity" },
      { label: "Active incidents", value: "14", delta: "−6", trend: "up", icon: "AlertTriangle" },
      { label: "Avg response", value: "2m 41s", delta: "−22s", trend: "up", icon: "Timer" },
    ]}
    leftChart="line" rightChart="bar"
    features={[
      { title: "Traffic optimization", metric: "+18%", detail: "Average corridor throughput after AI signal coordination across 412 intersections." },
      { title: "Public services", metric: "98.2%", detail: "311 request resolution within SLA, with auto-routing across 9 city agencies." },
      { title: "Urban analytics", metric: "1.4B", detail: "Events ingested daily across mobility, environmental, and civic data feeds." },
      { title: "Infrastructure planning", metric: "32 scenarios", detail: "Active multi-year planning simulations across districts." },
      { title: "Citizen monitoring", metric: "4.7 / 5", detail: "Sentiment score across feedback channels and reported issues." },
      { title: "Emergency response", metric: "−31%", detail: "Reduction in median response time after multi-agent coordination." },
    ]}
  />,
});