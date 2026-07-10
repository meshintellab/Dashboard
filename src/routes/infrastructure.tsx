import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/ModulePage";
export const Route = createFileRoute("/infrastructure")({
  head: () => ({ meta: [{ title: "Infrastructure Control — MeshIntellab" }] }),
  component: () => <ModulePage
    eyebrow="Command" title="Infrastructure Control"
    description="Centralized control plane for every connected system in the mesh"
    kpis={[
      { label: "Systems", value: "5,482", delta: "+12", trend: "up", icon: "Cpu" },
      { label: "Health", value: "98.4%", delta: "+0.3%", trend: "up", icon: "Activity" },
      { label: "Throughput", value: "1.4 GB/s", delta: "+6%", trend: "up", icon: "Network" },
      { label: "SLAs met", value: "99.92%", delta: "30d", trend: "up", icon: "ShieldCheck" },
    ]}
    leftChart="line" rightChart="area"
    features={[
      { title: "Control plane", metric: "Active-active", detail: "Multi-region control plane with sub-second failover." },
      { title: "Policy engine", metric: "1,240 rules", detail: "Authorization, routing, and orchestration policies." },
      { title: "Asset registry", metric: "5,482", detail: "Live registry of every connected system with full lineage." },
      { title: "Change management", metric: "0 rollbacks", detail: "Successful change deployment streak across the fleet." },
      { title: "Telemetry pipeline", metric: "12.8M/s", detail: "Ingest, enrich, and route events to AI and storage." },
      { title: "Disaster recovery", metric: "RPO 30s", detail: "Cross-region snapshots and chaos-tested failover." },
    ]}
  />,
});