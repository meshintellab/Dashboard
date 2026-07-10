import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { PageHeader } from "@/components/PageHeader";
import { FileBarChart, Download, Calendar, CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Reports — MeshIntellab" }] }),
  component: ReportsPage,
});

const reports = [
  { name: "Infrastructure health · Weekly", type: "Infrastructure", size: "4.2 MB", updated: "2h ago" },
  { name: "Agent performance · Daily", type: "Agents", size: "1.8 MB", updated: "12m ago" },
  { name: "Optimization impact · Monthly", type: "Optimization", size: "8.4 MB", updated: "1d ago" },
  { name: "Risk register · Quarterly", type: "Risk", size: "12.6 MB", updated: "4d ago" },
  { name: "Energy carbon · Monthly", type: "Energy", size: "6.1 MB", updated: "3d ago" },
  { name: "Traffic incidents · Weekly", type: "Transportation", size: "2.4 MB", updated: "6h ago" },
];

function ReportsPage() {
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [schedulingReport, setSchedulingReport] = useState<string | null>(null);
  const [creatingReport, setCreatingReport] = useState(false);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDownloadPDF = (reportName: string) => {
    const content = `PDF Report: ${reportName}\nGenerated: ${new Date().toISOString()}\n\nThis is a sample PDF report content for ${reportName}.`;
    const blob = new Blob([content], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportName.replace(/[^a-z0-9]/gi, '_')}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNotification('success', `PDF downloaded: ${reportName}`);
  };

  const handleDownloadExcel = (reportName: string) => {
    const content = `Report,Type,Size,Updated\n${reportName},Report,Sample,${new Date().toISOString()}`;
    const blob = new Blob([content], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportName.replace(/[^a-z0-9]/gi, '_')}.xls`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNotification('success', `Excel downloaded: ${reportName}`);
  };

  const handleSchedule = (reportName: string) => {
    setSchedulingReport(reportName);
  };

  const handleNewReport = () => {
    setCreatingReport(true);
  };

  const closeSchedule = () => {
    setSchedulingReport(null);
  };

  const saveSchedule = () => {
    showNotification('success', `Schedule saved for: ${schedulingReport}`);
    setSchedulingReport(null);
  };

  const closeNewReport = () => {
    setCreatingReport(false);
  };

  const createReport = () => {
    showNotification('success', 'New report created successfully');
    setCreatingReport(false);
  };

  return (
    <AppShell title="Reports" subtitle="Generate, schedule, and export infrastructure intelligence reports">
      {notification && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg border ${notification.type === 'success' ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/20 border-rose-500/30 text-rose-300'}`}>
          {notification.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
          <span className="text-sm">{notification.message}</span>
        </div>
      )}
      <PageHeader eyebrow="Reports" title="Report Library" description="PDF, Excel, and scheduled exports" action={
        <button onClick={handleNewReport} className="text-xs font-medium px-3 py-2 rounded-md bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)]">+ New report</button>
      } />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((r) => (
          <Panel key={r.name} title={r.type} action={r.updated}>
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-md bg-[oklch(0.18_0.025_200_/_0.6)] border border-cyan/20 grid place-items-center">
                <FileBarChart className="h-5 w-5 text-[var(--cyan)]" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium truncate">{r.name}</div>
                <div className="text-[10px] text-muted-foreground mt-0.5">{r.size}</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <button onClick={() => handleDownloadPDF(r.name)} className="flex items-center justify-center gap-1 text-[10px] px-2 py-1.5 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.06)]"><Download className="h-3 w-3" />PDF</button>
              <button onClick={() => handleDownloadExcel(r.name)} className="flex items-center justify-center gap-1 text-[10px] px-2 py-1.5 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.06)]"><Download className="h-3 w-3" />Excel</button>
              <button onClick={() => handleSchedule(r.name)} className="flex items-center justify-center gap-1 text-[10px] px-2 py-1.5 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.06)]"><Calendar className="h-3 w-3" />Sched</button>
            </div>
          </Panel>
        ))}
      </div>
      {schedulingReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-[oklch(0.18_0.025_200)] border border-cyan/20 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-2">Schedule Report: {schedulingReport}</h3>
            <div className="space-y-4 text-sm">
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Frequency</label>
                <select className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm">
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Monthly</option>
                  <option>Quarterly</option>
                </select>
              </div>
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Time</label>
                <input type="time" className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm" defaultValue="09:00" />
              </div>
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Email Recipients</label>
                <input type="text" className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm" placeholder="admin@city.gov, ops@city.gov" />
              </div>
            </div>
            <div className="flex gap-2 mt-6 justify-end">
              <button onClick={closeSchedule} className="text-xs px-4 py-2 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.06)]">Cancel</button>
              <button onClick={saveSchedule} className="text-xs px-4 py-2 rounded bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)]">Save Schedule</button>
            </div>
          </div>
        </div>
      )}
      {creatingReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-[oklch(0.18_0.025_200)] border border-cyan/20 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-2">Create New Report</h3>
            <div className="space-y-4 text-sm">
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Report Name</label>
                <input type="text" className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm" placeholder="Enter report name" />
              </div>
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Type</label>
                <select className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm">
                  <option>Infrastructure</option>
                  <option>Agents</option>
                  <option>Optimization</option>
                  <option>Risk</option>
                  <option>Energy</option>
                  <option>Transportation</option>
                </select>
              </div>
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Data Source</label>
                <select className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm">
                  <option>All agents</option>
                  <option>Specific domain</option>
                  <option>Custom query</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-6 justify-end">
              <button onClick={closeNewReport} className="text-xs px-4 py-2 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.06)]">Cancel</button>
              <button onClick={createReport} className="text-xs px-4 py-2 rounded bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)]">Create Report</button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}