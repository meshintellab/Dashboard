import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { useState, useRef, useEffect } from "react";
import { Send, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/copilot")({
  head: () => ({ meta: [{ title: "AI Copilot — MeshIntellab" }] }),
  component: Copilot,
});

const suggestions = [
  "What's the current state of Grid A-12?",
  "Predict traffic in Metro Line 4 for next 2 hours",
  "Which agents are underperforming today?",
  "Summarize the last 5 critical alerts",
  "Forecast water demand for Riverside this weekend",
];

function answer(q: string) {
  if (/grid|energy/i.test(q)) return "Grid A-12 is at 87% capacity with one transformer flagged for overload risk. Energy Agent #291 has rerouted 142 MW to the neighboring grid and queued maintenance for 02:00. Carbon intensity trending −3.2% WoW.";
  if (/traffic|metro/i.test(q)) return "Metro Line 4 throughput will rise 18% in the next 90 minutes. Traffic Agent #742 pre-staged 14 signal timing adjustments and dispatched 3 transit assets. Expected congestion delta: +6%.";
  if (/under|perform/i.test(q)) return "12 agents below 80% over the last 4h: 6× Utility (pressure anomalies), 4× IoT (firmware drift), 2× Industrial (sensor calibration). Remediation runbooks drafted.";
  if (/alert|critical/i.test(q)) return "Last 5 critical alerts span 3 domains: 2 energy, 2 utility, 1 industrial. All have auto-mitigations applied; 2 need human acknowledgement.";
  if (/water|riverside|forecast/i.test(q)) return "Riverside water demand peaks at 412 ML/day this weekend (+8% vs baseline). Predictive model v4 confidence: 92.4%. No supply risk.";
  return "Working across the mesh — synthesizing telemetry from 14,820 agents and 5,482 connected systems. Ask about energy, traffic, utilities, industrial assets, alerts, or forecasts.";
}

function Copilot() {
  const [msgs, setMsgs] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Copilot online. I have read-write access to the mesh as a Super Admin. How can I help coordinate today?" },
  ]);
  const [input, setInput] = useState("");
  const scrollerRef = useRef<HTMLDivElement>(null);
  useEffect(() => { scrollerRef.current?.scrollTo({ top: 999999, behavior: "smooth" }); }, [msgs]);

  function send(text: string) {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => setMsgs((m) => [...m, { role: "ai", text: answer(text) }]), 500);
  }

  return (
    <AppShell title="AI Copilot" subtitle="Conversational interface to the entire mesh">
      <div className="grid gap-4 lg:grid-cols-[1fr_320px] h-[calc(100vh-160px)]">
        <Panel className="flex flex-col" title="Chat with MeshIntellab Copilot" action="Model · mesh-llm-4">
          <div ref={scrollerRef} className="flex-1 overflow-y-auto space-y-4 -mx-1 px-1">
            {msgs.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
                {m.role === "ai" && <div className="h-8 w-8 shrink-0 rounded-md bg-gradient-to-br from-[var(--cyan)] to-[var(--magenta)] grid place-items-center"><Sparkles className="h-4 w-4 text-[oklch(0.16_0.02_210)]" /></div>}
                <div className={`max-w-[80%] rounded-lg px-4 py-2.5 text-sm ${m.role === "user" ? "bg-[oklch(0.85_0.17_190_/_0.15)] border border-cyan/30" : "glass"}`}>{m.text}</div>
              </motion.div>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="pt-3 mt-3 border-t border-cyan/15">
            <div className="flex items-center gap-2 rounded-md border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] px-3 py-2 focus-within:neon-border">
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about infrastructure, agents, forecasts…" className="flex-1 bg-transparent text-sm outline-none" />
              <button className="h-8 w-8 rounded-md bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] grid place-items-center text-[oklch(0.16_0.02_210)]"><Send className="h-4 w-4" /></button>
            </div>
          </form>
        </Panel>
        <div className="space-y-4">
          <Panel title="Suggestions">
            <div className="space-y-2">
              {suggestions.map((s) => (
                <button key={s} onClick={() => send(s)} className="block w-full text-left text-xs px-3 py-2 rounded-md border border-cyan/15 hover:bg-[oklch(0.85_0.17_190_/_0.06)] hover:border-cyan/30 transition">{s}</button>
              ))}
            </div>
          </Panel>
          <Panel title="Context">
            <ul className="text-xs space-y-1.5 text-muted-foreground">
              <li>• 14,820 agents online</li>
              <li>• 5,482 systems connected</li>
              <li>• 7 active critical alerts</li>
              <li>• Last sync: 38ms ago</li>
              <li>• Permissions: Super Admin</li>
            </ul>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}