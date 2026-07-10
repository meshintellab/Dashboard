import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { AGENTS } from "@/lib/mock-data";

const actions = ["rerouted traffic", "balanced load", "throttled pump", "scaled compute", "dispatched crew", "adjusted signal", "isolated fault", "optimized route"];

export function AgentFeed() {
  const [items, setItems] = useState(() => AGENTS.slice(0, 6).map((a, i) => ({ ...a, action: actions[i % actions.length], k: i })));
  useEffect(() => {
    const id = setInterval(() => {
      setItems((prev) => {
        const next = AGENTS[Math.floor(Math.random() * AGENTS.length)];
        const k = (prev[0]?.k ?? 0) + 1;
        return [{ ...next, action: actions[Math.floor(Math.random() * actions.length)], k }, ...prev].slice(0, 8);
      });
    }, 1800);
    return () => clearInterval(id);
  }, []);
  return (
    <ul className="space-y-2">
      <AnimatePresence initial={false}>
        {items.map((a) => (
          <motion.li
            key={a.k}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-3 rounded-md border border-cyan/10 bg-[oklch(0.18_0.025_200_/_0.3)] px-3 py-2"
          >
            <div className={`h-2 w-2 rounded-full pulse-dot ${a.status === "Critical" ? "bg-rose-400" : a.status === "Warning" ? "bg-amber-400" : "bg-emerald-400"}`} />
            <div className="min-w-0 flex-1">
              <div className="text-xs truncate">
                <span className="font-mono text-[var(--cyan)]">{a.name}</span>{" "}
                <span className="text-muted-foreground">{a.action} in {a.domain}</span>
              </div>
              <div className="text-[10px] text-muted-foreground">{a.id} · perf {a.performance}%</div>
            </div>
            <span className={`text-[10px] uppercase tracking-widest ${a.status === "Critical" ? "text-rose-400" : a.status === "Warning" ? "text-amber-400" : "text-emerald-400"}`}>{a.status}</span>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}