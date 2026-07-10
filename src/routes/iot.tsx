import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/ModulePage";
export const Route = createFileRoute("/iot")({
  head: () => ({ meta: [{ title: "IoT Network — MeshIntellab" }] }),
  component: () => <ModulePage
    eyebrow="Domain" title="IoT Network"
    description="Device management, sensor monitoring, edge compute, provisioning"
    kpis={[
      { label: "Devices online", value: "5,482", delta: "+12", trend: "up", icon: "Radio" },
      { label: "Telemetry rate", value: "12.8M/s", delta: "+8%", trend: "up", icon: "Activity" },
      { label: "Edge nodes", value: "184", delta: "all healthy", trend: "up", icon: "Cpu" },
      { label: "Firmware drift", value: "0.4%", delta: "-0.1%", trend: "up", icon: "Wrench" },
    ]}
    leftChart="area" rightChart="area"
    features={[
      { title: "Device management", metric: "5,482", detail: "Lifecycle management across vendors, regions and protocols." },
      { title: "Sensor monitoring", metric: "99.6%", detail: "Sensor availability with auto-failover to redundant feeds." },
      { title: "Network health", metric: "A+", detail: "End-to-end health across cellular, LoRa, NB-IoT, fiber backhaul." },
      { title: "Data collection", metric: "1.1 PB/mo", detail: "Compressed telemetry persisted to long-term storage." },
      { title: "Edge compute", metric: "184 nodes", detail: "Edge inference colocated with sensor clusters." },
      { title: "Provisioning", metric: "Zero-touch", detail: "Auto-provisioning, identity, certs and policies at first boot." },
    ]}
  />,
});