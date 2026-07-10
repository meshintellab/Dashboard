import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { PageHeader } from "@/components/PageHeader";
import ReactFlow, { Background, Controls, MiniMap, type Node, type Edge, MarkerType } from "reactflow";
import { useMemo } from "react";

export const Route = createFileRoute("/coordination")({
  head: () => ({ meta: [{ title: "Coordination Engine — MeshIntellab" }] }),
  component: Coordination,
});

function AgentNode({ data }: any) {
  return (
    <div className="px-3 py-2 rounded-lg glass neon-border min-w-[140px]">
      <div className="text-[9px] uppercase tracking-widest text-muted-foreground">{data.kind}</div>
      <div className="font-display text-xs font-bold neon-text">{data.label}</div>
      <div className="mt-1 text-[10px] text-muted-foreground">{data.detail}</div>
    </div>
  );
}

function Coordination() {
  const { nodes, edges } = useMemo(() => {
    const ns: Node[] = [
      { id: "core", position: { x: 380, y: 240 }, data: { label: "Mesh Coordinator", kind: "Core", detail: "v4.2 · 38ms" }, type: "agent" },
      { id: "city", position: { x: 80, y: 60 }, data: { label: "City Agent #001", kind: "Smart City", detail: "98% perf" }, type: "agent" },
      { id: "traffic", position: { x: 80, y: 200 }, data: { label: "Traffic Agent #742", kind: "Traffic", detail: "Metro 4" }, type: "agent" },
      { id: "energy", position: { x: 80, y: 340 }, data: { label: "Energy Agent #291", kind: "Energy", detail: "Grid A" }, type: "agent" },
      { id: "util", position: { x: 80, y: 480 }, data: { label: "Utility Agent #882", kind: "Utility", detail: "Riverside" }, type: "agent" },
      { id: "iot", position: { x: 700, y: 60 }, data: { label: "IoT Cluster NW", kind: "IoT", detail: "1,240 devices" }, type: "agent" },
      { id: "ind", position: { x: 700, y: 200 }, data: { label: "Industrial Agent #194", kind: "Industrial", detail: "Refinery 3" }, type: "agent" },
      { id: "emerg", position: { x: 700, y: 340 }, data: { label: "Emergency Coord", kind: "Emergency", detail: "On standby" }, type: "agent" },
      { id: "pred", position: { x: 700, y: 480 }, data: { label: "Predictive Engine", kind: "Forecast", detail: "Model v4" }, type: "agent" },
    ];
    const linkIds = ["city","traffic","energy","util","iot","ind","emerg","pred"];
    const es: Edge[] = linkIds.map((id) => ({
      id: `e-${id}`, source: "core", target: id, animated: true, markerEnd: { type: MarkerType.ArrowClosed, color: "oklch(0.85 0.17 190 / 0.8)" } as any,
    }));
    es.push({ id: "e-x1", source: "traffic", target: "emerg", animated: true });
    es.push({ id: "e-x2", source: "energy", target: "pred", animated: true });
    es.push({ id: "e-x3", source: "iot", target: "ind", animated: true });
    return { nodes: ns, edges: es };
  }, []);

  return (
    <AppShell title="Multi-Agent Coordination Engine" subtitle="Live relationships, communication flows, decision trees">
      <PageHeader eyebrow="Coordination" title="Mesh Topology" description="Real-time view of agent relationships and message flows" />
      <Panel className="p-0" title="Coordination graph" action="Streaming" accent>
        <div style={{ height: 620 }} className="relative">
          <ReactFlow nodes={nodes} edges={edges} nodeTypes={{ agent: AgentNode }} fitView proOptions={{ hideAttribution: true }}>
            <Background gap={28} color="oklch(0.85 0.17 190 / 0.12)" />
            <Controls />
            <MiniMap nodeColor={() => "oklch(0.85 0.17 190 / 0.5)"} maskColor="oklch(0.18 0.025 200 / 0.6)" style={{ background: "oklch(0.18 0.025 200)" }} />
          </ReactFlow>
        </div>
      </Panel>
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel title="Active channels">
          <div className="space-y-2 text-xs">
            {["mesh.core.broadcast", "traffic.coord.east", "energy.balance.A12", "iot.telemetry.nw", "emergency.dispatch"].map((c, i) => (
              <div key={c} className="flex items-center justify-between border-b border-cyan/10 pb-2 last:border-0">
                <span className="font-mono text-[var(--cyan)]">{c}</span>
                <span className="text-muted-foreground">{[8420, 1240, 6182, 9320, 412][i]} msg/s</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Consensus rounds (live)">
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 70 }, (_, i) => <div key={i} className="aspect-square rounded-sm" style={{ background: `oklch(0.85 0.17 190 / ${0.1 + ((i * 13) % 80) / 100})` }} />)}
          </div>
          <p className="mt-3 text-[10px] text-muted-foreground">Each cell = 1 consensus round across 14,820 agents.</p>
        </Panel>
        <Panel title="Decision tree depth">
          <div className="space-y-2 text-xs">
            {[["Avg depth", "4.8"], ["Max depth", "12"], ["Branches/sec", "182,041"], ["Backtracks", "1.2%"], ["Cache hit", "94.6%"]].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-cyan/10 pb-2 last:border-0">
                <span className="text-muted-foreground">{k}</span><span className="font-mono text-[var(--cyan)]">{v}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}