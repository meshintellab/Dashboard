import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { PageHeader } from "@/components/PageHeader";
import { ALERTS } from "@/lib/mock-data";
import { Kpi } from "@/components/Kpi";
import { useState } from "react";
import { CheckCircle, XCircle } from "lucide-react";

export const Route = createFileRoute("/alerts")({
  head: () => ({ meta: [{ title: "Alerts — MeshIntellab" }] }),
  component: AlertsPage,
});

function AlertsPage() {
  const [filter, setFilter] = useState<"All"|"Critical"|"Warning"|"Info">("All");
  const [alerts, setAlerts] = useState(ALERTS);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [investigatingAlert, setInvestigatingAlert] = useState<string | null>(null);
  const [appliedRecommendations, setAppliedRecommendations] = useState<Set<string>>(new Set());
  const list = alerts.filter(a => filter === "All" || a.severity === filter);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleInvestigate = (alertId: string) => {
    setInvestigatingAlert(alertId);
  };

  const closeInvestigation = () => {
    setInvestigatingAlert(null);
  };

  const handleApplyRecommendation = (recommendation: string) => {
    setAppliedRecommendations(prev => new Set([...prev, recommendation]));
    showNotification('success', `Applied recommendation successfully`);
  };

  const handleAcknowledge = (alertId: string) => {
    setAlerts(alerts.map(a => a.id === alertId ? { ...a, acknowledged: true } : a));
    showNotification('success', `Alert ${alertId} acknowledged`);
  };

  return (
    <AppShell title="Alert Management" subtitle="Critical alerts, infrastructure failures, AI recommendations">
      {notification && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg border ${notification.type === 'success' ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/20 border-rose-500/30 text-rose-300'}`}>
          {notification.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
          <span className="text-sm">{notification.message}</span>
        </div>
      )}
      <PageHeader eyebrow="Alerts" title="Alert Console" description="Real-time and historical alerts across the mesh" />
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <Kpi label="Critical (open)" value="7" delta="+2 in 1h" trend="down" icon="OctagonAlert" index={0} />
        <Kpi label="Warning (open)" value="34" delta="−4" trend="up" icon="AlertTriangle" index={1} />
        <Kpi label="Auto-mitigated" value="412" delta="last 24h" trend="up" icon="ShieldCheck" index={2} />
        <Kpi label="MTTR" value="3m 12s" delta="−18%" trend="up" icon="Timer" index={3} />
      </div>
      <Panel title="Alerts" action={
        <div className="flex items-center gap-1">
          {(["All","Critical","Warning","Info"] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded ${filter === f ? "bg-[oklch(0.85_0.17_190_/_0.15)] text-[var(--cyan)]" : "text-muted-foreground hover:text-foreground"}`}>{f}</button>
          ))}
        </div>
      }>
        <div className="space-y-2">
          {list.map((a) => (
            <div key={a.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 rounded-md border border-cyan/10 bg-[oklch(0.18_0.025_200_/_0.3)] px-3 py-2.5">
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${a.severity === "Critical" ? "bg-rose-500/20 text-rose-300" : a.severity === "Warning" ? "bg-amber-500/20 text-amber-300" : "bg-cyan/15 text-[var(--cyan)]"}`}>{a.severity.toUpperCase()}</span>
              <div className="min-w-0">
                <div className="text-sm truncate">{a.title}</div>
                <div className="text-[10px] text-muted-foreground">{a.id} · {a.source} · {a.time}</div>
              </div>
              <button onClick={() => handleAcknowledge(a.id)} className={`text-[10px] ${a.acknowledged ? "text-emerald-400" : "text-amber-400"}`}>{a.acknowledged ? "ACK" : "PENDING"}</button>
              <button onClick={() => handleInvestigate(a.id)} className="text-xs px-2 py-1 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.08)]">Investigate</button>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="AI-generated recommendations">
        <ul className="space-y-2 text-sm">
          {[
            "Pre-charge battery cluster B-7 by 12% ahead of expected grid stress at 18:30.",
            "Reroute 3 transit lines through Sector NW during the Riverside Arena event.",
            "Schedule predictive maintenance for Pump 14 in the next 6h to avoid Critical escalation.",
            "Throttle non-critical compute workloads at the Edge by 8% to recover latency budget.",
          ].map((r) => (
            <li key={r} className={`flex items-start gap-3 border-b border-cyan/10 pb-2 last:border-0 ${appliedRecommendations.has(r) ? 'opacity-50' : ''}`}>
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--cyan)] pulse-dot" />
              <span className="flex-1">{r}</span>
              {appliedRecommendations.has(r) ? (
                <span className="text-xs px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Applied</span>
              ) : (
                <button onClick={() => handleApplyRecommendation(r)} className="text-xs px-2 py-1 rounded bg-[oklch(0.85_0.17_190_/_0.12)] text-[var(--cyan)] border border-cyan/30">Apply</button>
              )}
            </li>
          ))}
        </ul>
      </Panel>
      {investigatingAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-[oklch(0.18_0.025_200)] border border-cyan/20 rounded-lg p-6 max-w-lg w-full mx-4">
            <h3 className="text-lg font-semibold mb-2">Investigate Alert: {investigatingAlert}</h3>
            <div className="space-y-4 text-sm">
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Root Cause Analysis</label>
                <textarea className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm" rows={3} placeholder="Enter investigation notes..." />
              </div>
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Resolution Action</label>
                <select className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm">
                  <option>Auto-resolve</option>
                  <option>Manual intervention required</option>
                  <option>Escalate to team</option>
                  <option>False positive - dismiss</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-6 justify-end">
              <button onClick={closeInvestigation} className="text-xs px-4 py-2 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.06)]">Cancel</button>
              <button onClick={() => { handleAcknowledge(investigatingAlert); closeInvestigation(); }} className="text-xs px-4 py-2 rounded bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)]">Submit & Resolve</button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}