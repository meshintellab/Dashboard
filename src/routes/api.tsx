import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { PageHeader } from "@/components/PageHeader";
import { AreaChartC } from "@/components/MiniChart";
import { TIME_SERIES } from "@/lib/mock-data";
import { Copy, Eye, KeyRound, Webhook, CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/api")({
  head: () => ({ meta: [{ title: "API Management — MeshIntellab" }] }),
  component: ApiPage,
});

function ApiPage() {
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [creatingKey, setCreatingKey] = useState(false);
  const [editingWebhook, setEditingWebhook] = useState<string | null>(null);
  const [apiKeys, setApiKeys] = useState([
    { name: "Production", key: "mesh_sk_live_...8f2a", scope: "Full", last: "2m ago" },
    { name: "Staging", key: "mesh_sk_test_...3b1c", scope: "Read", last: "1h ago" },
    { name: "Analytics", key: "mesh_sk_live_...7d4e", scope: "Stream", last: "4h ago" },
  ]);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleNewKey = () => {
    setCreatingKey(true);
  };

  const handleCopyKey = async (keyName: string) => {
    const key = apiKeys.find(k => k.name === keyName)?.key || '';
    try {
      await navigator.clipboard.writeText(key);
      showNotification('success', `API key ${keyName} copied to clipboard`);
    } catch (err) {
      showNotification('error', 'Failed to copy to clipboard');
    }
  };

  const handleViewKey = (keyName: string) => {
    showNotification('success', `Viewing full API key for: ${keyName}`);
  };

  const handleEditWebhook = (webhookUrl: string) => {
    setEditingWebhook(webhookUrl);
  };

  const closeCreateKey = () => {
    setCreatingKey(false);
  };

  const createKey = (name: string, scope: string) => {
    const newKey = {
      name,
      key: `mesh_sk_${Math.random() < 0.5 ? 'live' : 'test'}_${Math.random().toString(36).substring(2, 8)}...${Math.random().toString(36).substring(2, 6)}`,
      scope,
      last: "Just now"
    };
    setApiKeys([...apiKeys, newKey]);
    showNotification('success', `API key "${name}" created successfully`);
    setCreatingKey(false);
  };

  const closeEditWebhook = () => {
    setEditingWebhook(null);
  };

  const saveWebhook = () => {
    showNotification('success', 'Webhook configuration saved');
    setEditingWebhook(null);
  };

  return (
    <AppShell title="API Management" subtitle="Keys, webhooks, rate limits, usage, docs">
      {notification && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg border ${notification.type === 'success' ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/20 border-rose-500/30 text-rose-300'}`}>
          {notification.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
          <span className="text-sm">{notification.message}</span>
        </div>
      )}
      <PageHeader eyebrow="API" title="Developer Platform" description="Programmatic access to the mesh" action={
        <button onClick={handleNewKey} className="text-xs font-medium px-3 py-2 rounded-md bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)]">+ New key</button>
      } />
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2" title="API usage" action="Last 24h">
          <AreaChartC data={TIME_SERIES} dataKey="decisions" color="var(--magenta)" height={240} />
        </Panel>
        <Panel title="Rate limits">
          <div className="space-y-3 text-xs">
            {[["Read", 38, 100], ["Write", 12, 50], ["Stream", 64, 80], ["Admin", 4, 20]].map(([k, v, m]: any) => (
              <div key={k}>
                <div className="flex justify-between"><span>{k}</span><span className="text-muted-foreground">{v} / {m} req/s</span></div>
                <div className="mt-1 h-1.5 rounded bg-[oklch(0.18_0.025_200)] overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)]" style={{ width: `${(v/m)*100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <Panel title="API keys">
        <div className="space-y-2">
          {[
            { name: "prod-orchestrator", scope: "read,write", key: "mesh_live_8k4j…q21", last: "2m ago" },
            { name: "analytics-readonly", scope: "read", key: "mesh_live_2x9p…7a8", last: "14m ago" },
            { name: "webhook-bridge", scope: "stream", key: "mesh_live_q1m4…b09", last: "1h ago" },
          ].map((k) => (
            <div key={k.name} className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto_auto] items-center gap-3 rounded-md border border-cyan/10 bg-[oklch(0.18_0.025_200_/_0.3)] px-3 py-2.5">
              <KeyRound className="h-4 w-4 text-[var(--cyan)]" />
              <div>
                <div className="text-sm">{k.name}</div>
                <div className="text-[10px] text-muted-foreground font-mono">{k.key}</div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[oklch(0.85_0.17_190_/_0.1)] text-[var(--cyan)]">{k.scope}</span>
              <span className="text-[10px] text-muted-foreground">{k.last}</span>
              <div className="flex gap-1">
                <button onClick={() => handleCopyKey(k.name)} className="h-7 w-7 grid place-items-center rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.08)]"><Copy className="h-3 w-3" /></button>
                <button onClick={() => handleViewKey(k.name)} className="h-7 w-7 grid place-items-center rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.08)]"><Eye className="h-3 w-3" /></button>
              </div>
            </div>
          ))}
        </div>
      </Panel>
      {creatingKey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-[oklch(0.18_0.025_200)] border border-cyan/20 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-2">Create New API Key</h3>
            <div className="space-y-4 text-sm">
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Key Name</label>
                <input id="keyName" type="text" className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm" placeholder="e.g., Development" />
              </div>
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Scope</label>
                <select id="keyScope" className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm">
                  <option>Full</option>
                  <option>Read</option>
                  <option>Write</option>
                  <option>Stream</option>
                  <option>Admin</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-6 justify-end">
              <button onClick={closeCreateKey} className="text-xs px-4 py-2 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.06)]">Cancel</button>
              <button onClick={() => {
                const name = (document.getElementById('keyName') as HTMLInputElement)?.value || 'New Key';
                const scope = (document.getElementById('keyScope') as HTMLSelectElement)?.value || 'Full';
                createKey(name, scope);
              }} className="text-xs px-4 py-2 rounded bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)]">Create Key</button>
            </div>
          </div>
        </div>
      )}
      {editingWebhook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-[oklch(0.18_0.025_200)] border border-cyan/20 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-2">Edit Webhook</h3>
            <div className="space-y-4 text-sm">
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Webhook URL</label>
                <input type="text" defaultValue={editingWebhook} className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm" />
              </div>
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Event Filter</label>
                <input type="text" placeholder="alerts.*, decisions.*" className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm" />
              </div>
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Status</label>
                <select className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm">
                  <option>Active</option>
                  <option>Paused</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-6 justify-end">
              <button onClick={closeEditWebhook} className="text-xs px-4 py-2 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.06)]">Cancel</button>
              <button onClick={saveWebhook} className="text-xs px-4 py-2 rounded bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)]">Save Changes</button>
            </div>
          </div>
        </div>
      )}
      <Panel title="Webhooks">
        <div className="space-y-2">
          {[
            { url: "https://city.gov/api/mesh/events", events: "alerts.*", status: "Active" },
            { url: "https://utility.example.com/hooks/mesh", events: "decisions.utility.*", status: "Active" },
            { url: "https://industrial.example.com/api/in", events: "industrial.failures", status: "Paused" },
          ].map((w) => (
            <div key={w.url} className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 rounded-md border border-cyan/10 px-3 py-2.5 bg-[oklch(0.18_0.025_200_/_0.3)]">
              <Webhook className="h-4 w-4 text-[var(--magenta)]" />
              <div className="min-w-0">
                <div className="text-sm font-mono truncate">{w.url}</div>
                <div className="text-[10px] text-muted-foreground">{w.events}</div>
              </div>
              <span className={`text-[10px] uppercase tracking-widest ${w.status === "Active" ? "text-emerald-400" : "text-amber-400"}`}>{w.status}</span>
              <button onClick={() => handleEditWebhook(w.url)} className="text-xs px-2 py-1 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.08)]">Edit</button>
            </div>
          ))}
        </div>
      </Panel>
    </AppShell>
  );
}