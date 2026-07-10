import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { Kpi } from "@/components/Kpi";
import { InfraMap } from "@/components/InfraMap";
import { AgentFeed } from "@/components/AgentFeed";
import { AreaChartC, DonutC, LineChartC } from "@/components/MiniChart";
import { KPIS, TIME_SERIES, ENERGY_MIX, ALERTS, type AlertItem } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { toast } from "sonner";

export const Route = createFileRoute("/overview")({
  head: () => ({ meta: [{ title: "Overview — MeshIntellab Command Center" }] }),
  component: Overview,
});

function Overview() {
  const [alerts, setAlerts] = useState(ALERTS);
  const [refreshing, setRefreshing] = useState(false);
  const [telemetryMode, setTelemetryMode] = useState<"agents" | "decisions">("agents");

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setAlerts((current) => current.map((a) => ({ ...a, time: a.acknowledged ? a.time : "Now" })));
      setRefreshing(false);
      toast.success("Dashboard refreshed", { description: "Live data reloaded." });
    }, 900);
  };

  const acknowledgeAlert = (id: string) => {
    setAlerts((current) => current.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)));
    toast(`${id} acknowledged`, { description: "Critical alert has been logged." });
  };

  return (
    <AppShell title="Command Center · Overview" subtitle="Live mesh of agents across all connected infrastructure">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-cyan/10 bg-[oklch(0.18_0.025_200_/_0.3)] p-4">
        <div>
          <div className="text-sm font-semibold text-foreground">Live controls</div>
          <p className="text-xs text-muted-foreground">Refresh and switch the overview metrics in real time.</p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="text-xs font-medium px-3 py-2 rounded-md bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {refreshing ? "Refreshing…" : "Refresh data"}
        </button>
      </div>
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-6">
        {KPIS.map((k, i) => (
          <div key={k.label} className={i === 0 ? "col-span-2 lg:col-span-2" : "col-span-1"}>
            <Kpi {...(k as any)} index={i} />
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2" title="Infrastructure Health Map" action={<span className="text-[var(--cyan)]">LIVE</span>} accent>
          <InfraMap />
          <div className="mt-3 grid grid-cols-2 md:grid-cols-5 gap-2 text-[10px]">
            {[
              { c: "var(--pink)", l: "Energy Grids" },
              { c: "var(--magenta)", l: "Traffic Systems" },
              { c: "var(--chart-4)", l: "Utilities" },
              { c: "var(--cyan)", l: "IoT Sensors" },
              { c: "var(--chart-5)", l: "Industrial" },
            ].map((x) => (
              <div key={x.l} className="flex items-center gap-2 text-muted-foreground">
                <span className="h-2 w-2 rounded-full" style={{ background: x.c, boxShadow: `0 0 8px ${x.c}` }} />{x.l}
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Agent Activity Feed" action="Streaming">
          <AgentFeed />
        </Panel>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2" title="Mesh telemetry" action={
          <div className="flex items-center gap-2">
            {(["agents", "decisions"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setTelemetryMode(mode)}
                className={`text-[10px] px-3 py-1 rounded border ${telemetryMode === mode ? "bg-[var(--cyan)] text-background border-transparent" : "border-cyan/20 text-muted-foreground hover:bg-[oklch(0.85_0.17_190_/_0.08)]"}`}
              >
                {mode}
              </button>
            ))}
          </div>
        }>
          <LineChartC data={TIME_SERIES} lines={[{ key: telemetryMode, color: telemetryMode === "agents" ? "var(--cyan)" : "var(--magenta)" }]} height={260} />
        </Panel>
        <Panel title="Energy mix" action="Now">
          <DonutC data={ENERGY_MIX} height={220} />
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            {ENERGY_MIX.map((e) => (
              <div key={e.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: e.color }} />{e.name}</span>
                <span className="text-muted-foreground">{e.value}%</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel title="Latency" action="ms"><AreaChartC data={TIME_SERIES} dataKey="latency" color="var(--pink)" /></Panel>
        <Panel title="Infrastructure health" action="%"><AreaChartC data={TIME_SERIES} dataKey="health" color="var(--cyan)" /></Panel>
        <Panel title="System status" action="Now">
          <div className="space-y-2.5 text-sm">
            {[
              { l: "Mesh coordinator", s: "Healthy" },
              { l: "Decision engine", s: "Healthy" },
              { l: "Telemetry pipeline", s: "Warning" },
              { l: "Digital twin renderer", s: "Healthy" },
              { l: "Edge compute · NW", s: "Critical" },
              { l: "Predictive model v4", s: "Healthy" },
            ].map((x) => {
              const color = x.s === "Critical" ? "rose" : x.s === "Warning" ? "amber" : "emerald";
              return (
                <div key={x.l} className="flex items-center justify-between border-b border-cyan/10 pb-2 last:border-0">
                  <span className="text-foreground/80">{x.l}</span>
                  <span className={`text-[10px] uppercase tracking-widest text-${color}-400`}>{x.s}</span>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
      <Panel title="Critical alerts" action="Last 60m">
        <div className="space-y-2">
          {alerts.slice(0, 5).map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-md border border-cyan/10 bg-[oklch(0.18_0.025_200_/_0.3)] px-3 py-2.5">
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${a.severity === "Critical" ? "bg-rose-500/20 text-rose-300" : a.severity === "Warning" ? "bg-amber-500/20 text-amber-300" : "bg-cyan/15 text-[var(--cyan)]"}`}>{a.severity.toUpperCase()}</span>
              <div className="min-w-0">
                <div className="text-sm truncate">{a.title}</div>
                <div className="text-[10px] text-muted-foreground">{a.id} · {a.source}</div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="text-[10px] text-muted-foreground">{a.time}</span>
                <button
                  type="button"
                  onClick={() => acknowledgeAlert(a.id)}
                  disabled={a.acknowledged}
                  className="text-[10px] rounded-md border border-cyan/20 px-2 py-1 bg-[oklch(0.18_0.025_200_/_0.6)] text-[var(--cyan)] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {a.acknowledged ? "Resolved" : "Acknowledge"}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </Panel>
    </AppShell>
  );
}