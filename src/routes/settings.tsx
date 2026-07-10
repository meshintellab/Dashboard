import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { PageHeader } from "@/components/PageHeader";
import { useState, useEffect } from "react";
import { CheckCircle, XCircle, Save, User as UserIcon } from "lucide-react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — MeshIntellab" }] }),
  component: SettingsPage,
});

const tabs = ["Organization", "Security", "Notifications", "AI Configuration", "Theme", "System"] as const;

function SettingsPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Organization");
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('meshSettings');
    return saved ? JSON.parse(saved) : {
      organization: { name: "City of Helsinki", domain: "helsinki.fi", timezone: "Europe/Helsinki" },
      security: { mfa: true, sessionTimeout: "30m", ipWhitelist: "" },
      notifications: { email: true, slack: false, webhook: "" },
      ai: { model: "GPT-4", temperature: 0.7, maxTokens: 2000 },
      theme: { mode: "dark", accent: "cyan" },
      system: { logging: "info", retention: "90d", backup: "daily" }
    };
  });
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSave = () => {
    localStorage.setItem('meshSettings', JSON.stringify(settings));
    showNotification('success', `${tab} settings saved successfully`);
  };

  return (
    <AppShell title="Settings" subtitle="Organization, security, notifications, AI, theme, system">
      {notification && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg border ${notification.type === 'success' ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/20 border-rose-500/30 text-rose-300'}`}>
          {notification.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
          <span className="text-sm">{notification.message}</span>
        </div>
      )}
      <PageHeader eyebrow="Settings" title={tab} description="Configure your workspace" action={
        <button onClick={handleSave} className="flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-md bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)]"><Save className="h-3.5 w-3.5" />Save changes</button>
      } />
      <div className="flex flex-wrap gap-1">
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} className={`text-xs px-3 py-1.5 rounded-md border ${tab === t ? "border-cyan/40 bg-[oklch(0.85_0.17_190_/_0.1)] text-[var(--cyan)]" : "border-cyan/10 hover:bg-[oklch(0.85_0.17_190_/_0.05)]"}`}>{t}</button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title={tab + " · core"}>
          <div className="space-y-3 text-sm">
              <label className="block">
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Name</span>
                <input readOnly value={user?.displayName || "Admin User"} className="mt-1 w-full rounded-md border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] px-3 py-2 text-sm outline-none text-muted-foreground" />
              </label>
              <label className="block">
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Email</span>
                <input readOnly value={user?.email || ""} className="mt-1 w-full rounded-md border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] px-3 py-2 text-sm outline-none text-muted-foreground" />
              </label>
              <label className="block">
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Organization name</span>
                <input defaultValue="MeshIntellab Demo" className="mt-1 w-full rounded-md border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] px-3 py-2 text-sm outline-none focus:neon-border" />
              </label>
              <label className="block">
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Workspace ID</span>
                <input defaultValue="ws_8420q1" className="mt-1 w-full rounded-md border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] px-3 py-2 text-sm outline-none focus:neon-border" />
              </label>
          </div>
        </Panel>
        <Panel title="Toggles">
          <div className="space-y-3 text-sm">
            {[
              ["Require MFA for all users", true],
              ["Auto-mitigate critical alerts", true],
              ["Allow agent self-scaling", false],
              ["Send weekly digests", true],
              ["Beta features", false],
            ].map(([k, v]: any) => (
              <Toggle key={k} label={k} defaultOn={v} />
            ))}
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}

function Toggle({ label, defaultOn }: { label: string; defaultOn: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button onClick={() => setOn(!on)} className="w-full flex items-center justify-between text-left rounded-md border border-cyan/10 px-3 py-2.5 bg-[oklch(0.18_0.025_200_/_0.3)] hover:bg-[oklch(0.85_0.17_190_/_0.05)] transition">
      <span>{label}</span>
      <span className={`relative h-5 w-9 rounded-full transition ${on ? "bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)]" : "bg-[oklch(0.18_0.025_200)] border border-cyan/20"}`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition ${on ? "left-4" : "left-0.5"}`} />
      </span>
    </button>
  );
}