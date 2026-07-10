import { motion } from "framer-motion";

const nodes = [
  { x: 12, y: 22, type: "energy", label: "Grid A" },
  { x: 28, y: 40, type: "iot", label: "IoT NW" },
  { x: 42, y: 18, type: "traffic", label: "Metro 4" },
  { x: 55, y: 36, type: "utility", label: "Water R" },
  { x: 70, y: 24, type: "industrial", label: "Refinery 3" },
  { x: 82, y: 50, type: "energy", label: "Grid B" },
  { x: 35, y: 62, type: "traffic", label: "Port E" },
  { x: 60, y: 70, type: "iot", label: "Sensors S" },
  { x: 78, y: 78, type: "industrial", label: "Plant 7" },
  { x: 18, y: 78, type: "utility", label: "Waste W" },
  { x: 50, y: 50, type: "city", label: "City Core" },
];
const colorOf = (t: string) => ({
  energy: "var(--pink)", iot: "var(--cyan)", traffic: "var(--magenta)",
  utility: "var(--chart-4)", industrial: "var(--chart-5)", city: "var(--cyan)",
}[t] || "var(--cyan)");

export function InfraMap() {
  return (
    <div className="relative h-[420px] rounded-lg overflow-hidden grid-bg scanline border border-cyan/15">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {nodes.flatMap((n, i) => nodes.slice(i + 1).map((m, j) => {
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d > 35) return null;
          return <line key={`${i}-${j}`} x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke="oklch(0.85 0.17 190 / 0.25)" strokeWidth="0.15" />;
        }))}
      </svg>
      {nodes.map((n, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: i * 0.08 }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          <div className="relative">
            <div className="h-3 w-3 rounded-full pulse-dot" style={{ background: colorOf(n.type), boxShadow: `0 0 12px ${colorOf(n.type)}` }} />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap text-[10px] font-mono text-foreground/80 bg-[oklch(0.18_0.025_200_/_0.6)] px-1.5 py-0.5 rounded">
              {n.label}
            </div>
          </div>
        </motion.div>
      ))}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-muted-foreground">
        <span>LAT 40.7128° N · LON 74.0060° W</span>
        <span className="text-[var(--cyan)]">LIVE · MESH SYNCED</span>
      </div>
    </div>
  );
}