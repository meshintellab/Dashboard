import { useMemo, useState, useEffect } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/ui/panel";
import { Kpi } from "@/components/Kpi";
import { AreaChartC, BarChartC, LineChartC } from "@/components/MiniChart";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import { doc, getDoc, setDoc, collection, onSnapshot, addDoc, query, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";

export function ModulePage({
  title, eyebrow, description, kpis, leftChart = "area", rightChart = "bar", features,
}: {
  title: string; eyebrow: string; description: string;
  kpis: { label: string; value: string; delta: string; trend: "up" | "down" | "flat"; icon: string }[];
  leftChart?: "area" | "line"; rightChart?: "area" | "bar" | "line";
  features: { title: string; metric: string; detail: string }[];
}) {
  const [configOpen, setConfigOpen] = useState(false);
  const [syncMode, setSyncMode] = useState<"auto" | "manual">("auto");
  const [enableAlerts, setEnableAlerts] = useState(true);
  const [monitoringLevel, setMonitoringLevel] = useState<"standard" | "elevated">("standard");
  const [selectedFeature, setSelectedFeature] = useState(features[0]?.title ?? null);
  const [leftMetric, setLeftMetric] = useState(leftChart === "line" ? "agents" : "health");
  const [rightMetric, setRightMetric] = useState(rightChart === "bar" ? "latency" : "latency");
  const leftOptions = leftChart === "line" ? ["agents", "decisions"] : ["health", "latency"];
  const rightOptions = rightChart === "bar" ? ["latency", "health"] : ["latency", "agents"];

  const [timeSeries, setTimeSeries] = useState<any[]>([]);

  // Subscribe to live telemetry data with local fallback
  useEffect(() => {
    let unsubscribe = () => {};
    let useLocal = false;

    try {
      const q = query(collection(db, "telemetry"), orderBy("t", "desc"), limit(20));
      unsubscribe = onSnapshot(q, (snapshot) => {
        const data = snapshot.docs.map(doc => doc.data()).reverse();
        if (data.length > 0) {
          setTimeSeries(data);
        }
      }, (error) => {
        console.warn("Firestore subscription failed, falling back to local simulation:", error);
        useLocal = true;
      });
    } catch (e) {
      console.warn("Firestore init failed:", e);
      useLocal = true;
    }

    const interval = setInterval(() => {
      const now = new Date();
      const newData = {
        t: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        health: Math.floor(Math.random() * 20) + 80,
        latency: Math.floor(Math.random() * 50) + 10,
        agents: Math.floor(Math.random() * 500) + 10000,
        decisions: Math.floor(Math.random() * 1000) + 5000
      };

      if (!useLocal) {
        addDoc(collection(db, "telemetry"), newData).catch((err) => {
          console.warn("Firestore write failed, switching to local mode:", err);
          useLocal = true;
        });
      }

      if (useLocal) {
        setTimeSeries(prev => {
          const updated = [...prev, newData];
          return updated.slice(-20);
        });
      }
    }, 3000);

    return () => {
      unsubscribe();
      clearInterval(interval);
    };
  }, []);

  const activeFeature = useMemo(
    () => features.find((f) => f.title === selectedFeature),
    [features, selectedFeature],
  );

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const docRef = doc(db, "configs", title);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.syncMode) setSyncMode(data.syncMode);
          if (data.enableAlerts !== undefined) setEnableAlerts(data.enableAlerts);
          if (data.monitoringLevel) setMonitoringLevel(data.monitoringLevel);
          return; // Exit if Firestore succeeded
        }
      } catch (error) {
        console.warn("Error fetching config from Firestore, falling back to local storage:", error);
      }
      
      // Fallback to local storage
      const localData = localStorage.getItem(`config-${title}`);
      if (localData) {
        const data = JSON.parse(localData);
        if (data.syncMode) setSyncMode(data.syncMode);
        if (data.enableAlerts !== undefined) setEnableAlerts(data.enableAlerts);
        if (data.monitoringLevel) setMonitoringLevel(data.monitoringLevel);
      }
    };
    fetchConfig();
  }, [title]);

  const handleFeatureAction = (title: string) => {
    setSelectedFeature(title);
    toast(`${title} selected`, { description: "Showing details for this feature." });
  };

  const handleSaveConfig = async () => {
    const configData = { syncMode, enableAlerts, monitoringLevel };
    try {
      await setDoc(doc(db, "configs", title), configData);
      setConfigOpen(false);
      toast.success(`${title} configuration saved`, { description: "Live mesh settings updated in Firestore." });
    } catch (error) {
      console.warn("Error saving config to Firestore, saving locally:", error);
      localStorage.setItem(`config-${title}`, JSON.stringify(configData));
      setConfigOpen(false);
      toast.success(`${title} configuration saved locally`, { description: "Saved to local storage (Firestore unavailable)." });
    }
  };

  return (
    <AppShell title={title} subtitle={description}>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={
          <Dialog open={configOpen} onOpenChange={setConfigOpen}>
            <DialogTrigger asChild>
              <button className="text-xs font-medium px-3 py-2 rounded-md neon-border bg-[oklch(0.18_0.025_200_/_0.4)] hover:bg-[oklch(0.18_0.025_200_/_0.7)] transition">
                Configure
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Configure {title}</DialogTitle>
                <DialogDescription>Tune system behavior for this domain and save live settings.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <label className="space-y-2 text-sm">
                  <span className="block text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Sync mode</span>
                  <select
                    value={syncMode}
                    onChange={(event) => setSyncMode(event.target.value as "auto" | "manual")}
                    className="w-full rounded-md border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] px-3 py-2 text-sm outline-none focus:neon-border"
                  >
                    <option value="auto">Auto adapt</option>
                    <option value="manual">Manual control</option>
                  </select>
                </label>
                <label className="flex items-center justify-between rounded-md border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] px-3 py-2 text-sm">
                  <span>Enable alert escalation</span>
                  <button
                    type="button"
                    onClick={() => setEnableAlerts((value) => !value)}
                    className={`rounded-full px-3 py-1 text-xs ${enableAlerts ? "bg-[var(--cyan)] text-background" : "border border-cyan/20 text-muted-foreground"}`}
                  >
                    {enableAlerts ? "On" : "Off"}
                  </button>
                </label>
                <label className="space-y-2 text-sm">
                  <span className="block text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Monitoring level</span>
                  <div className="flex gap-2">
                    {(["standard", "elevated"] as const).map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setMonitoringLevel(level)}
                        className={`rounded-full px-3 py-1 text-xs ${monitoringLevel === level ? "bg-[var(--magenta)] text-background" : "border border-cyan/20 text-muted-foreground"}`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </label>
              </div>
              <DialogFooter>
                <button
                  type="button"
                  onClick={() => setConfigOpen(false)}
                  className="text-xs px-4 py-2 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.06)]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveConfig}
                  className="text-xs px-4 py-2 rounded bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)]"
                >
                  Save settings
                </button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {kpis.map((k, i) => <Kpi key={k.label} {...k} index={i} />)}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2" title="Realtime telemetry" action="Last 24h">
          <div className="mb-3 flex flex-wrap gap-2">
            {leftOptions.map((metric) => (
              <button
                key={metric}
                type="button"
                onClick={() => setLeftMetric(metric)}
                className={`text-[10px] px-3 py-1 rounded border ${leftMetric === metric ? "bg-[var(--cyan)] text-background border-transparent" : "border-cyan/20 text-muted-foreground hover:bg-[oklch(0.85_0.17_190_/_0.08)]"}`}
              >
                {metric}
              </button>
            ))}
          </div>
          {leftChart === "area" ? (
            <AreaChartC data={timeSeries.length ? timeSeries : []} dataKey={leftMetric} color="var(--cyan)" height={260} />
          ) : (
            <LineChartC data={timeSeries.length ? timeSeries : []} lines={[{ key: leftMetric, color: "var(--cyan)" }]} height={260} />
          )}
        </Panel>
        <Panel title="Performance index" action="Live">
          <div className="mb-3 flex flex-wrap gap-2">
            {rightOptions.map((metric) => (
              <button
                key={metric}
                type="button"
                onClick={() => setRightMetric(metric)}
                className={`text-[10px] px-3 py-1 rounded border ${rightMetric === metric ? "bg-[var(--magenta)] text-background border-transparent" : "border-cyan/20 text-muted-foreground hover:bg-[oklch(0.85_0.17_190_/_0.08)]"}`}
              >
                {metric}
              </button>
            ))}
          </div>
          {rightChart === "bar" ? (
            <BarChartC data={timeSeries.slice(Math.max(0, timeSeries.length - 12))} dataKey={rightMetric} x="t" color="var(--magenta)" height={260} />
          ) : (
            <AreaChartC data={timeSeries.length ? timeSeries : []} dataKey={rightMetric} color="var(--pink)" height={260} />
          )}
        </Panel>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <Panel key={f.title} title={f.title}>
            <div className="font-display text-2xl font-bold neon-text">{f.metric}</div>
            <p className="text-xs text-muted-foreground mt-2">{f.detail}</p>
            <div className="mt-4 h-1.5 rounded-full bg-[oklch(0.18_0.025_200)] overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)]" style={{ width: `${50 + (f.title.length * 7) % 50}%` }} />
            </div>
          </Panel>
        ))}
      </div>
    </AppShell>
  );
}