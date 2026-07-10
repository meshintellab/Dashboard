import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { PageHeader } from "@/components/PageHeader";
import { AreaChartC, LineChartC } from "@/components/MiniChart";
import { TIME_SERIES } from "@/lib/mock-data";
import { useState } from "react";
import { Play, Square, FlaskConical } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/simulations")({
  head: () => ({ meta: [{ title: "Simulations — MeshIntellab" }] }),
  component: Sims,
});

const scenarios = [
  { id: "S-01", name: "Heatwave + grid stress", risk: "High", duration: "72h", impact: "+18% energy demand" },
  { id: "S-02", name: "Major event downtown", risk: "Medium", duration: "8h", impact: "Traffic +42%" },
  { id: "S-03", name: "Cyclone-grade storm landfall", risk: "Critical", duration: "36h", impact: "Multi-domain failures" },
  { id: "S-04", name: "Refinery valve failure cascade", risk: "High", duration: "4h", impact: "Industrial shutdown" },
  { id: "S-05", name: "EV adoption +25% by 2027", risk: "Low", duration: "24mo", impact: "Grid topology shift" },
];

function Sims() {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [pick, setPick] = useState(scenarios[2]);
  function start() {
    setRunning(true); setProgress(0);
    const id = setInterval(() => setProgress((p) => {
      const n = p + Math.random() * 8;
      if (n >= 100) { clearInterval(id); setRunning(false); return 100; }
      return n;
    }), 220);
  }
  return (
    <AppShell title="Infrastructure Simulation Engine" subtitle="Digital twin scenarios, impact prediction, risk assessment">
      <PageHeader eyebrow="Simulations" title={pick.name} description={`Scenario ${pick.id} · ${pick.duration} · ${pick.impact}`} action={
        <button onClick={running ? () => setRunning(false) : start} className="flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-md bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)]">
          {running ? <><Square className="h-3.5 w-3.5" />Abort</> : <><Play className="h-3.5 w-3.5" />Run simulation</>}
        </button>
      } />
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Panel title="Scenario builder">
          <div className="space-y-2">
            {scenarios.map((s) => (
              <button key={s.id} onClick={() => setPick(s)} className={`w-full text-left rounded-md p-3 border transition ${pick.id === s.id ? "border-cyan/40 bg-[oklch(0.85_0.17_190_/_0.08)]" : "border-cyan/10 hover:bg-[oklch(0.85_0.17_190_/_0.04)]"}`}>
                <div className="flex items-center justify-between">
                  <div className="font-mono text-[10px] text-[var(--cyan)]">{s.id}</div>
                  <span className={`text-[9px] uppercase tracking-widest ${s.risk === "Critical" ? "text-rose-400" : s.risk === "High" ? "text-amber-400" : s.risk === "Medium" ? "text-yellow-300" : "text-emerald-400"}`}>{s.risk}</span>
                </div>
                <div className="text-xs mt-1">{s.name}</div>
                <div className="text-[10px] text-muted-foreground mt-1">{s.duration} · {s.impact}</div>
              </button>
            ))}
          </div>
        </Panel>
        <Panel title="Digital twin · Live impact" action={running ? "RUNNING" : progress === 100 ? "COMPLETE" : "IDLE"} accent>
          <div className="relative h-[360px] rounded-lg grid-bg scanline border border-cyan/15 overflow-hidden">
            <div className="absolute inset-0 grid place-items-center">
              <motion.div animate={{ rotate: running ? 360 : 0 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }}>
                <div className="h-64 w-64 rounded-full border border-cyan/30 grid place-items-center">
                  <div className="h-44 w-44 rounded-full border border-magenta/30 grid place-items-center">
                    <div className="h-24 w-24 rounded-full bg-gradient-to-br from-[var(--cyan)]/30 to-[var(--magenta)]/30 grid place-items-center neon-border">
                      <FlaskConical className="h-8 w-8 text-[var(--cyan)]" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            <div className="absolute bottom-3 left-3 right-3">
              <div className="text-[10px] text-muted-foreground mb-1 flex justify-between">
                <span>Simulation progress</span><span>{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-[oklch(0.18_0.025_200)] overflow-hidden">
                <motion.div animate={{ width: `${progress}%` }} className="h-full bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)]" />
              </div>
            </div>
          </div>
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mt-4 text-xs">
            {[["Predicted failures", "12"], ["Avoidable", "9"], ["Optimization gain", "+14%"], ["Confidence", "91%"]].map(([k, v]) => (
              <div key={k} className="glass rounded-md p-3">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{k}</div>
                <div className="font-display text-lg neon-text">{v}</div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Impact forecast" action="Energy load">
          <AreaChartC data={TIME_SERIES} dataKey="agents" color="var(--cyan)" />
        </Panel>
        <Panel title="Risk projection" action="Multi-domain">
          <LineChartC data={TIME_SERIES} lines={[{ key: "decisions", color: "var(--pink)" }, { key: "health", color: "var(--cyan)" }]} />
        </Panel>
      </div>
    </AppShell>
  );
}