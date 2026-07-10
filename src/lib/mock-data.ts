// Mock data for MeshIntellab dashboard
export type AgentType = "Traffic" | "Energy" | "Utility" | "Industrial" | "IoT" | "City" | "Emergency";
export type AgentStatus = "Healthy" | "Warning" | "Critical" | "Idle";

export interface Agent {
  id: string;
  name: string;
  type: AgentType;
  status: AgentStatus;
  domain: string;
  performance: number;
  decisions: number;
  cpu: number;
  memory: number;
  uptime: string;
  lastDecision: string;
}

const types: AgentType[] = ["Traffic", "Energy", "Utility", "Industrial", "IoT", "City", "Emergency"];
const statuses: AgentStatus[] = ["Healthy", "Healthy", "Healthy", "Healthy", "Warning", "Critical", "Idle"];
const domains = ["District 7", "Sector NW", "Grid A-12", "Refinery 3", "Port East", "Metro Line 4", "Riverside", "Downtown"];

function seeded(i: number) {
  return ((Math.sin(i * 9301 + 49297) + 1) / 2);
}

export const AGENTS: Agent[] = Array.from({ length: 64 }, (_, i) => {
  const t = types[i % types.length];
  const s = statuses[Math.floor(seeded(i) * statuses.length)];
  return {
    id: `AG-${(742 + i).toString().padStart(4, "0")}`,
    name: `${t} Agent #${742 + i}`,
    type: t,
    status: s,
    domain: domains[i % domains.length],
    performance: Math.round(72 + seeded(i + 3) * 28),
    decisions: Math.round(120 + seeded(i + 7) * 9800),
    cpu: Math.round(10 + seeded(i + 11) * 80),
    memory: Math.round(20 + seeded(i + 13) * 70),
    uptime: `${Math.floor(seeded(i + 17) * 320)}d ${Math.floor(seeded(i + 19) * 24)}h`,
    lastDecision: `${Math.floor(seeded(i + 23) * 59)}s ago`,
  };
});

export const KPIS = [
  { label: "Active AI Agents", value: "14,820", delta: "+184", trend: "up", icon: "Bot" },
  { label: "Infrastructure Health", value: "98.4%", delta: "+0.3%", trend: "up", icon: "Activity" },
  { label: "Connected Systems", value: "5,482", delta: "+12", trend: "up", icon: "Network" },
  { label: "Response Time", value: "38ms", delta: "-4ms", trend: "up", icon: "Zap" },
  { label: "Daily Optimizations", value: "2.1M", delta: "+8.2%", trend: "up", icon: "Sparkles" },
  { label: "Risk Score", value: "Low", delta: "Stable", trend: "flat", icon: "ShieldCheck" },
];

export const TIME_SERIES = Array.from({ length: 48 }, (_, i) => ({
  t: `${String(Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`,
  agents: Math.round(13500 + Math.sin(i / 3) * 600 + seeded(i) * 400),
  decisions: Math.round(40000 + Math.cos(i / 4) * 8000 + seeded(i + 2) * 5000),
  health: Math.round(94 + Math.sin(i / 5) * 3 + seeded(i + 3) * 2),
  latency: Math.round(30 + Math.sin(i / 2) * 8 + seeded(i + 4) * 6),
}));

export const ENERGY_MIX = [
  { name: "Solar", value: 32, color: "var(--cyan)" },
  { name: "Wind", value: 24, color: "var(--chart-4)" },
  { name: "Hydro", value: 18, color: "var(--chart-5)" },
  { name: "Gas", value: 16, color: "var(--magenta)" },
  { name: "Nuclear", value: 10, color: "var(--pink)" },
];

export const TRAFFIC_FLOW = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, "0")}:00`,
  vehicles: Math.round(800 + Math.sin((i - 8) / 3) * 1400 + seeded(i) * 200 + 1400),
  incidents: Math.round(seeded(i + 5) * 6),
}));

export const UTILITY_USE = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  water: Math.round(120 + seeded(i) * 80),
  waste: Math.round(60 + seeded(i + 2) * 40),
  gas: Math.round(90 + seeded(i + 3) * 50),
}));

export type AlertSeverity = "Critical" | "Warning" | "Info";
export interface AlertItem {
  id: string;
  severity: AlertSeverity;
  title: string;
  source: string;
  time: string;
  acknowledged: boolean;
}
export const ALERTS: AlertItem[] = [
  { id: "AL-2041", severity: "Critical", title: "Transformer overload — Grid A-12", source: "Energy Agent #291", time: "2m ago", acknowledged: false },
  { id: "AL-2040", severity: "Warning", title: "Traffic congestion spike — Metro Line 4", source: "Traffic Agent #742", time: "5m ago", acknowledged: false },
  { id: "AL-2039", severity: "Critical", title: "Water pressure anomaly — Riverside", source: "Utility Agent #882", time: "11m ago", acknowledged: true },
  { id: "AL-2038", severity: "Warning", title: "Predictive maintenance flagged — Pump 14", source: "Industrial Agent #194", time: "22m ago", acknowledged: false },
  { id: "AL-2037", severity: "Info", title: "Renewable yield exceeded forecast by 8%", source: "Energy Agent #310", time: "31m ago", acknowledged: true },
  { id: "AL-2036", severity: "Warning", title: "IoT cluster offline — Sector NW", source: "IoT Coordinator", time: "48m ago", acknowledged: false },
  { id: "AL-2035", severity: "Critical", title: "Industrial valve pressure exceeds threshold", source: "Industrial Agent #198", time: "1h ago", acknowledged: true },
];

export const DECISIONS = Array.from({ length: 18 }, (_, i) => ({
  id: `DC-${10240 + i}`,
  agent: AGENTS[i % AGENTS.length].name,
  action: ["Rerouted traffic", "Balanced load", "Throttled pump", "Scaled compute", "Dispatched crew", "Adjusted signal", "Isolated fault"][i % 7],
  confidence: Math.round(72 + seeded(i + 30) * 28),
  impact: ["+12% throughput", "-3% energy", "+0.4% uptime", "-180ms latency", "+8% safety", "+2% efficiency"][i % 6],
  time: `${Math.floor(seeded(i + 40) * 59)}m ago`,
}));

export const INTEGRATIONS = [
  { name: "SCADA Bridge", category: "Industrial", status: "Connected", events: "1.4M/day" },
  { name: "AWS IoT Core", category: "IoT", status: "Connected", events: "12.8M/day" },
  { name: "Azure Digital Twins", category: "Smart City", status: "Connected", events: "640K/day" },
  { name: "OpenCity API", category: "Government", status: "Connected", events: "92K/day" },
  { name: "ESRI ArcGIS", category: "GIS", status: "Connected", events: "210K/day" },
  { name: "Siemens MindSphere", category: "Industrial", status: "Degraded", events: "880K/day" },
  { name: "Tesla VPP", category: "Energy", status: "Connected", events: "320K/day" },
  { name: "HERE Mobility", category: "Transportation", status: "Connected", events: "2.1M/day" },
];