import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { PageHeader } from "@/components/PageHeader";
import { AGENTS, type Agent } from "@/lib/mock-data";
import { useMemo, useState, useEffect } from "react";
import { Search, Plus, Pause, Play, RotateCcw, Trash2, Filter, CheckCircle, XCircle } from "lucide-react";
import { Kpi } from "@/components/Kpi";

export const Route = createFileRoute("/agents")({
  head: () => ({ meta: [{ title: "AI Agents — MeshIntellab" }] }),
  component: AgentsPage,
});

function AgentsPage() {
  const [q, setQ] = useState("");
  const [type, setType] = useState<string>("All");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Agent | null>(null);
  const [agents, setAgents] = useState<Agent[]>(AGENTS);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const perPage = 10;

  useEffect(() => {
    fetch('http://localhost:3001/api/agents')
      .then(res => res.json())
      .then(data => {
        setAgents(data);
        if (data.length > 0) setSelected(data[0]);
      })
      .catch(err => console.log('Backend not available yet, using mock data'));
  }, []);

  const filtered = useMemo(() => agents.filter(a =>
    (type === "All" || a.type === type) &&
    (q === "" || a.name.toLowerCase().includes(q.toLowerCase()) || a.id.toLowerCase().includes(q.toLowerCase()))
  ), [q, type, agents]);
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const view = filtered.slice((page - 1) * perPage, page * perPage);
  const current = selected ?? agents[0];

  const types = ["All", "Traffic", "Energy", "Utility", "Industrial", "IoT", "City", "Emergency"];

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleCreateAgent = () => {
    const newAgent: Agent = {
      id: `AGT-${(agents.length + 1).toString().padStart(4, '0')}`,
      name: `New Agent ${agents.length + 1}`,
      type: "Traffic",
      domain: "Metro 4",
      performance: 95,
      cpu: 42,
      memory: 38,
      status: "Active",
      decisions: 0,
      uptime: "0m",
      lastDecision: "Never"
    };
    setAgents([...agents, newAgent]);
    setSelected(newAgent);
    showNotification('success', `Agent ${newAgent.id} created successfully`);
    setShowCreateModal(false);
  };

  const handlePauseAgent = () => {
    if (!current) return;
    setAgents(agents.map(a => a.id === current.id ? { ...a, status: "Idle" } : a));
    setSelected({ ...current, status: "Idle" });
    showNotification('success', `Agent ${current.id} paused`);
  };

  const handleResumeAgent = () => {
    if (!current) return;
    setAgents(agents.map(a => a.id === current.id ? { ...a, status: "Active" } : a));
    setSelected({ ...current, status: "Active" });
    showNotification('success', `Agent ${current.id} resumed`);
  };

  const handleRestartAgent = () => {
    if (!current) return;
    setAgents(agents.map(a => a.id === current.id ? { ...a, status: "Active", uptime: "0m" } : a));
    setSelected({ ...current, status: "Active", uptime: "0m" });
    showNotification('success', `Agent ${current.id} restarted`);
  };

  const handleDeleteAgent = () => {
    if (!current) return;
    setAgents(agents.filter(a => a.id !== current.id));
    setSelected(agents[0] || null);
    showNotification('success', `Agent ${current.id} deleted`);
  };

  return (
    <AppShell title="AI Agents" subtitle="Manage every coordinating agent across the mesh">
      {notification && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg border ${notification.type === 'success' ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/20 border-rose-500/30 text-rose-300'}`}>
          {notification.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
          <span className="text-sm">{notification.message}</span>
        </div>
      )}
      <PageHeader eyebrow="Mesh roster" title="AI Agents" description={`${agents.length} active · ${view.length} displayed in current view`} action={
        <button onClick={handleCreateAgent} className="flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-md bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)]"><Plus className="h-3.5 w-3.5" />Create agent</button>
      } />
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <Kpi label="Total agents" value="14,820" delta="+184 today" trend="up" icon="Bot" index={0} />
        <Kpi label="Healthy" value="14,402" delta="97.2%" trend="up" icon="ShieldCheck" index={1} />
        <Kpi label="Warning" value="386" delta="2.6%" trend="flat" icon="AlertTriangle" index={2} />
        <Kpi label="Critical" value="32" delta="0.2%" trend="down" icon="OctagonAlert" index={3} />
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Panel title="Agent registry" action={
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2 py-1 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)]">
              <Search className="h-3 w-3" />
              <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search agents…" className="bg-transparent outline-none w-32 md:w-44 text-xs" />
            </div>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)]">
              <Filter className="h-3 w-3" />
              <select value={type} onChange={(e) => { setType(e.target.value); setPage(1); }} className="bg-transparent outline-none text-xs">
                {types.map(t => <option key={t} className="bg-[oklch(0.18_0.025_200)]">{t}</option>)}
              </select>
            </div>
          </div>
        }>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-left text-muted-foreground uppercase tracking-widest text-[10px]">
                  <th className="py-2 pr-3">Agent</th><th className="py-2 pr-3">Type</th><th className="py-2 pr-3">Domain</th>
                  <th className="py-2 pr-3">Perf</th><th className="py-2 pr-3">CPU</th><th className="py-2 pr-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {view.map((a) => (
                  <tr key={a.id} onClick={() => setSelected(a)} className={`cursor-pointer border-t border-cyan/10 hover:bg-[oklch(0.85_0.17_190_/_0.05)] ${current.id === a.id ? "bg-[oklch(0.85_0.17_190_/_0.06)]" : ""}`}>
                    <td className="py-2 pr-3">
                      <div className="font-mono text-[var(--cyan)]">{a.id}</div>
                      <div className="text-muted-foreground">{a.name}</div>
                    </td>
                    <td className="py-2 pr-3">{a.type}</td>
                    <td className="py-2 pr-3">{a.domain}</td>
                    <td className="py-2 pr-3">{a.performance}%</td>
                    <td className="py-2 pr-3">{a.cpu}%</td>
                    <td className="py-2 pr-3">
                      <span className={`text-[10px] px-2 py-0.5 rounded ${a.status === "Critical" ? "bg-rose-500/20 text-rose-300" : a.status === "Warning" ? "bg-amber-500/20 text-amber-300" : a.status === "Idle" ? "bg-cyan/15 text-[var(--cyan)]" : "bg-emerald-500/20 text-emerald-300"}`}>{a.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
            <div>Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}</div>
            <div className="flex items-center gap-2">
              <button onClick={() => setPage(Math.max(1, page - 1))} className="px-2 py-1 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.06)]">Prev</button>
              <span>Page {page} / {pages}</span>
              <button onClick={() => setPage(Math.min(pages, page + 1))} className="px-2 py-1 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.06)]">Next</button>
            </div>
          </div>
        </Panel>
        <Panel title="Agent details" action={current.id} accent>
          <div className="space-y-3">
            <div className="font-display text-lg neon-text">{current.name}</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                ["Type", current.type], ["Domain", current.domain],
                ["Performance", `${current.performance}%`], ["Decisions", current.decisions.toLocaleString()],
                ["CPU", `${current.cpu}%`], ["Memory", `${current.memory}%`],
                ["Uptime", current.uptime], ["Last decision", current.lastDecision],
              ].map(([k, v]) => (
                <div key={k as string} className="rounded border border-cyan/10 bg-[oklch(0.18_0.025_200_/_0.4)] p-2">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{k}</div>
                  <div className="mt-0.5">{v}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Btn icon={<Pause className="h-3.5 w-3.5" />} onClick={handlePauseAgent}>Pause</Btn>
              <Btn icon={<Play className="h-3.5 w-3.5" />} onClick={handleResumeAgent}>Resume</Btn>
              <Btn icon={<RotateCcw className="h-3.5 w-3.5" />} onClick={handleRestartAgent}>Restart</Btn>
              <Btn icon={<Trash2 className="h-3.5 w-3.5" />} danger onClick={handleDeleteAgent}>Delete</Btn>
            </div>
            <div className="pt-2 border-t border-cyan/10">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Decision history (7d)</div>
              <div className="flex items-end gap-1 h-16">
                {Array.from({ length: 28 }, (_, i) => {
                  const h = 30 + ((current.performance * (i + 3)) % 70);
                  return <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-[var(--cyan)]/40 to-[var(--magenta)]/70" style={{ height: `${h}%` }} />;
                })}
              </div>
            </div>
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}

function Btn({ children, icon, danger, onClick }: any) {
  return (
    <button onClick={onClick} className={`flex items-center justify-center gap-1.5 text-xs px-3 py-2 rounded-md border ${danger ? "border-rose-500/30 hover:bg-rose-500/10 text-rose-300" : "border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.08)]"}`}>
      {icon}{children}
    </button>
  );
}