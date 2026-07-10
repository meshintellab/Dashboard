import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { PageHeader } from "@/components/PageHeader";
import { Kpi } from "@/components/Kpi";
import { AreaChartC } from "@/components/MiniChart";
import { TIME_SERIES } from "@/lib/mock-data";
import { Download, CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/billing")({
  head: () => ({ meta: [{ title: "Billing — MeshIntellab" }] }),
  component: BillingPage,
});

function BillingPage() {
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleManagePlan = () => {
    showNotification('success', 'Plan management settings opened');
  };

  const handleDownloadInvoice = (invoiceId: string) => {
    showNotification('success', `Downloading invoice: ${invoiceId}`);
  };

  return (
    <AppShell title="Billing & Subscription" subtitle="Plan, usage, invoices, payment methods, enterprise licensing">
      {notification && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg border ${notification.type === 'success' ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/20 border-rose-500/30 text-rose-300'}`}>
          {notification.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
          <span className="text-sm">{notification.message}</span>
        </div>
      )}
      <PageHeader eyebrow="Billing" title="Enterprise Plan · Mesh Unlimited" description="Active across 14,820 agents and 5,482 systems" action={
        <button onClick={handleManagePlan} className="text-xs font-medium px-3 py-2 rounded-md neon-border bg-[oklch(0.18_0.025_200_/_0.5)]">Manage plan</button>
      } />
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <Kpi label="MRR" value="$184,200" delta="+6.2%" trend="up" icon="DollarSign" index={0} />
        <Kpi label="Agents used" value="14,820 / ∞" delta="Unlimited" trend="flat" icon="Bot" index={1} />
        <Kpi label="Data ingested" value="38.2 TB" delta="this cycle" trend="flat" icon="Database" index={2} />
        <Kpi label="Next invoice" value="Jul 02" delta="$184,200" trend="flat" icon="Calendar" index={3} />
      </div>
      <Panel title="Usage" action="Current cycle"><AreaChartC data={TIME_SERIES} dataKey="agents" color="var(--cyan)" height={240} /></Panel>
      <Panel title="Invoices">
        <table className="w-full text-xs">
          <thead><tr className="text-left text-muted-foreground uppercase tracking-widest text-[10px]"><th className="py-2 pr-3">Invoice</th><th className="py-2 pr-3">Date</th><th className="py-2 pr-3">Amount</th><th className="py-2 pr-3">Status</th><th></th></tr></thead>
          <tbody>
            {[
              ["INV-2026-006", "Jun 02, 2026", "$184,200", "Paid"],
              ["INV-2026-005", "May 02, 2026", "$181,840", "Paid"],
              ["INV-2026-004", "Apr 02, 2026", "$178,920", "Paid"],
              ["INV-2026-003", "Mar 02, 2026", "$176,400", "Paid"],
            ].map(([id, date, amt, status]) => (
              <tr key={id} className="border-t border-cyan/10">
                <td className="py-2 pr-3 font-mono text-[var(--cyan)]">{id}</td>
                <td className="py-2 pr-3">{date}</td>
                <td className="py-2 pr-3">{amt}</td>
                <td className="py-2 pr-3"><span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">{status}</span></td>
                <td className="py-2 pr-3 text-right"><button onClick={() => handleDownloadInvoice(id)} className="inline-flex items-center gap-1 text-xs text-[var(--cyan)] hover:underline"><Download className="h-3 w-3" />PDF</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </AppShell>
  );
}