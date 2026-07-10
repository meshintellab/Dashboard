import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { PageHeader } from "@/components/PageHeader";
import { LifeBuoy, MessageSquare, BookOpen, Phone, CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/support")({
  head: () => ({ meta: [{ title: "Support — MeshIntellab" }] }),
  component: SupportPage,
});

function SupportPage() {
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleOpenSupport = (option: string) => {
    switch(option) {
      case 'Live chat':
        showNotification('success', 'Live chat widget opened');
        break;
      case 'Hotline':
        window.open('tel:+18006374684', '_blank');
        showNotification('success', 'Dialing hotline: +1 800 MESHINTL');
        break;
      case 'Docs':
        window.open('https://docs.meshintellab.com', '_blank');
        showNotification('success', 'Opening documentation in new tab');
        break;
      case 'Status':
        window.open('https://status.meshintellab.com', '_blank');
        showNotification('success', 'Opening status page in new tab');
        break;
    }
  };

  return (
    <AppShell title="Support" subtitle="Enterprise 24/7 support, knowledge base, tickets">
      {notification && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg border ${notification.type === 'success' ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/20 border-rose-500/30 text-rose-300'}`}>
          {notification.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
          <span className="text-sm">{notification.message}</span>
        </div>
      )}
      <PageHeader eyebrow="Support" title="How can we help?" description="Direct line to our infrastructure SRE team" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { i: MessageSquare, t: "Live chat", d: "Median response · 24 sec" },
          { i: Phone, t: "Hotline", d: "+1 800 MESHINTL · 24/7" },
          { i: BookOpen, t: "Docs", d: "API, runbooks, playbooks" },
          { i: LifeBuoy, t: "Status", d: "All systems operational" },
        ].map(({ i: I, t, d }) => (
          <Panel key={t} title={t}>
            <I className="h-6 w-6 text-[var(--cyan)]" />
            <p className="text-xs text-muted-foreground mt-3">{d}</p>
            <button onClick={() => handleOpenSupport(t)} className="mt-4 w-full text-xs px-3 py-2 rounded-md neon-border bg-[oklch(0.18_0.025_200_/_0.4)] hover:bg-[oklch(0.18_0.025_200_/_0.7)]">Open</button>
          </Panel>
        ))}
      </div>
      <Panel title="Recent tickets">
        <table className="w-full text-xs">
          <thead><tr className="text-left text-muted-foreground uppercase tracking-widest text-[10px]"><th className="py-2 pr-3">ID</th><th className="py-2 pr-3">Subject</th><th className="py-2 pr-3">Severity</th><th className="py-2 pr-3">Status</th><th className="py-2 pr-3">Updated</th></tr></thead>
          <tbody>
            {[
              ["TKT-2041", "Webhook bridge intermittent 5xx", "P2", "In progress", "12m ago"],
              ["TKT-2040", "Request additional API quota for prod", "P3", "Resolved", "1h ago"],
              ["TKT-2039", "RBAC question on Infrastructure Manager", "P4", "Resolved", "4h ago"],
            ].map(([id, subj, sev, st, t]) => (
              <tr key={id} className="border-t border-cyan/10">
                <td className="py-2 pr-3 font-mono text-[var(--cyan)]">{id}</td>
                <td className="py-2 pr-3">{subj}</td>
                <td className="py-2 pr-3"><span className={`text-[10px] px-2 py-0.5 rounded ${sev === "P2" ? "bg-amber-500/20 text-amber-300" : sev === "P3" ? "bg-cyan/15 text-[var(--cyan)]" : "bg-muted text-muted-foreground"}`}>{sev}</span></td>
                <td className="py-2 pr-3">{st}</td>
                <td className="py-2 pr-3 text-muted-foreground">{t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </AppShell>
  );
}