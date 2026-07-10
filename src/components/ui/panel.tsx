import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Panel({ className, children, title, action, accent }: { className?: string; children: ReactNode; title?: ReactNode; action?: ReactNode; accent?: boolean }) {
  return (
    <div className={cn("glass rounded-xl relative overflow-hidden", accent && "neon-border", className)}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-3 px-4 md:px-5 py-3 border-b border-cyan/10">
          <div className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-foreground/85">{title}</div>
          <div className="text-xs text-muted-foreground">{action}</div>
        </div>
      )}
      <div className="p-4 md:p-5">{children}</div>
    </div>
  );
}