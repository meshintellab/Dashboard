import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { PageHeader } from "@/components/PageHeader";
import { INTEGRATIONS } from "@/lib/mock-data";
import { useState } from "react";
import { CheckCircle, XCircle } from "lucide-react";

export const Route = createFileRoute("/integrations")({
  head: () => ({ meta: [{ title: "Integrations — MeshIntellab" }] }),
  component: Integrations,
});

function Integrations() {
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [syncing, setSyncing] = useState<string | null>(null);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleConfigure = (integrationName: string) => {
    showNotification('success', `Configuration panel opened for: ${integrationName}`);
  };

  const handleSync = async (integrationName: string) => {
    setSyncing(integrationName);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setSyncing(null);
    showNotification('success', `Sync completed for: ${integrationName}`);
  };

  return (
    <AppShell title="Integrations" subtitle="SCADA, IoT, Smart City, government, GIS, industrial, energy, transportation">
      {notification && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg border ${notification.type === 'success' ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/20 border-rose-500/30 text-rose-300'}`}>
          {notification.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
          <span className="text-sm">{notification.message}</span>
        </div>
      )}
      <PageHeader eyebrow="Integrations" title="Connected systems" description="Bridge MeshIntellab into your existing infrastructure stack" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {INTEGRATIONS.map((i) => (
          <Panel key={i.name} title={i.category} action={
            <span className={`text-[10px] uppercase tracking-widest ${i.status === "Connected" ? "text-emerald-400" : "text-amber-400"}`}>{i.status}</span>
          }>
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-md grid place-items-center font-display text-xs bg-gradient-to-br from-[var(--cyan)]/30 to-[var(--magenta)]/30 border border-cyan/20">{i.name.split(" ").map(w => w[0]).slice(0,2).join("")}</div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium">{i.name}</div>
                <div className="text-[10px] text-muted-foreground mt-0.5">{i.events}</div>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={() => handleConfigure(i.name)} className="flex-1 text-xs px-2 py-1.5 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.06)]">Configure</button>
              <button onClick={() => handleSync(i.name)} disabled={syncing === i.name} className="flex-1 text-xs px-2 py-1.5 rounded bg-[oklch(0.85_0.17_190_/_0.12)] text-[var(--cyan)] border border-cyan/30 disabled:opacity-50 disabled:cursor-not-allowed">
                {syncing === i.name ? 'Syncing...' : 'Sync'}
              </button>
            </div>
          </Panel>
        ))}
      </div>
    </AppShell>
  );
}