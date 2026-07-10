import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { PageHeader } from "@/components/PageHeader";
import { DECISIONS, TIME_SERIES } from "@/lib/mock-data";
import { LineChartC } from "@/components/MiniChart";

export const Route = createFileRoute("/decisions")({
  head: () => ({ meta: [{ title: "AI Decisions — MeshIntellab" }] }),
  component: DecisionsPage,
});

function DecisionsPage() {
  return (
    <AppShell title="AI Decision Center" subtitle="Decision logs, explanations, confidence scores, recommendations">
      <PageHeader eyebrow="Decisions" title="Decision Stream" description="Every AI decision is logged, explained, and auditable" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2" title="Decisions per minute" action="Last 24h">
          <LineChartC data={TIME_SERIES} lines={[{ key: "decisions", color: "var(--magenta)" }]} height={240} />
        </Panel>
        <Panel title="Confidence distribution">
          <div className="space-y-2 text-xs">
            {[["95–100%", 64, "var(--cyan)"], ["85–95%", 22, "var(--chart-4)"], ["70–85%", 10, "var(--magenta)"], ["< 70%", 4, "var(--pink)"]].map(([l, v, c]: any) => (
              <div key={l}>
                <div className="flex justify-between text-muted-foreground"><span>{l}</span><span>{v}%</span></div>
                <div className="mt-1 h-1.5 rounded bg-[oklch(0.18_0.025_200)] overflow-hidden">
                  <div className="h-full" style={{ width: `${v}%`, background: c }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <Panel title="Decision log">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-left text-muted-foreground uppercase tracking-widest text-[10px]">
                <th className="py-2 pr-3">ID</th><th className="py-2 pr-3">Agent</th><th className="py-2 pr-3">Action</th>
                <th className="py-2 pr-3">Impact</th><th className="py-2 pr-3">Confidence</th><th className="py-2 pr-3">When</th>
              </tr>
            </thead>
            <tbody>
              {DECISIONS.map((d) => (
                <tr key={d.id} className="border-t border-cyan/10 hover:bg-[oklch(0.85_0.17_190_/_0.04)]">
                  <td className="py-2 pr-3 font-mono text-[var(--cyan)]">{d.id}</td>
                  <td className="py-2 pr-3">{d.agent}</td>
                  <td className="py-2 pr-3">{d.action}</td>
                  <td className="py-2 pr-3 text-emerald-300">{d.impact}</td>
                  <td className="py-2 pr-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-20 rounded bg-[oklch(0.18_0.025_200)] overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)]" style={{ width: `${d.confidence}%` }} />
                      </div>
                      <span>{d.confidence}%</span>
                    </div>
                  </td>
                  <td className="py-2 pr-3 text-muted-foreground">{d.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </AppShell>
  );
}