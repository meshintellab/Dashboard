import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";

export function Kpi({ label, value, delta, trend, icon, index = 0 }: { label: string; value: string; delta: string; trend: "up" | "down" | "flat"; icon: string; index?: number }) {
  const Icon = (Icons as any)[icon] ?? Icons.Activity;
  const trendColor = trend === "up" ? "text-emerald-400" : trend === "down" ? "text-rose-400" : "text-muted-foreground";
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="glass rounded-xl p-4 relative overflow-hidden group hover:neon-border transition"
    >
      <div className="flex items-start justify-between">
        <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
        <div className="h-8 w-8 grid place-items-center rounded-md bg-[oklch(0.18_0.025_200_/_0.6)] border border-cyan/20">
          <Icon className="h-4 w-4 text-[var(--cyan)]" />
        </div>
      </div>
      <div className="mt-3 font-display text-2xl md:text-3xl font-bold neon-text">{value}</div>
      <div className={cn("text-xs mt-1", trendColor)}>{delta}</div>
      <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-[var(--cyan)]/10 blur-2xl group-hover:bg-[var(--cyan)]/20 transition" />
    </motion.div>
  );
}