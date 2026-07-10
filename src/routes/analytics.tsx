import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { PageHeader } from "@/components/PageHeader";
import { AreaChartC, BarChartC, LineChartC, DonutC } from "@/components/MiniChart";
import { TIME_SERIES, ENERGY_MIX, TRAFFIC_FLOW, UTILITY_USE } from "@/lib/mock-data";
import { Kpi } from "@/components/Kpi";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Analytics — MeshIntellab" }] }),
  component: AnalyticsPage,
});

function AnalyticsPage() {
  return (
    <AppShell title="Infrastructure Analytics" subtitle="Performance, energy, traffic, utilities, AI activity, optimization impact">
      <PageHeader eyebrow="Analytics" title="Cross-domain analytics" description="A unified view across every domain in the mesh" />
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <Kpi label="Optimizations" value="2.1M" delta="+8.2%" trend="up" icon="Sparkles" index={0} />
        <Kpi label="Avg latency" value="38ms" delta="-4ms" trend="up" icon="Zap" index={1} />
        <Kpi label="Decisions / s" value="38,402" delta="+12%" trend="up" icon="Activity" index={2} />
        <Kpi label="Confidence" value="92.4%" delta="+1.1%" trend="up" icon="ShieldCheck" index={3} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Performance trends" action="14d"><LineChartC data={TIME_SERIES} lines={[{ key: "agents", color: "var(--cyan)" }, { key: "decisions", color: "var(--magenta)" }]} height={240} /></Panel>
        <Panel title="Infrastructure health" action="14d"><AreaChartC data={TIME_SERIES} dataKey="health" color="var(--cyan)" height={240} /></Panel>
        <Panel title="Energy usage" action="Mix"><DonutC data={ENERGY_MIX} height={240} /></Panel>
        <Panel title="Traffic flow" action="24h"><BarChartC data={TRAFFIC_FLOW} dataKey="vehicles" x="hour" color="var(--magenta)" height={240} /></Panel>
        <Panel title="Utility consumption" action="12mo"><LineChartC data={UTILITY_USE} x="month" lines={[{ key: "water", color: "var(--cyan)" }, { key: "gas", color: "var(--pink)" }, { key: "waste", color: "var(--magenta)" }]} height={240} /></Panel>
        <Panel title="AI agent activity" action="Latency vs decisions"><LineChartC data={TIME_SERIES} lines={[{ key: "latency", color: "var(--pink)" }, { key: "decisions", color: "var(--cyan)" }]} height={240} /></Panel>
      </div>
    </AppShell>
  );
}