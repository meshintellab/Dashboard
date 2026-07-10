import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="relative hidden lg:flex flex-col justify-between p-10 grid-bg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--cyan)]/10 via-transparent to-[var(--magenta)]/15" />
        <div className="relative z-10 flex items-center h-20 mb-4">
          <img src="/logo.png" alt="MeshIntellab logo" className="h-full max-w-[12rem] object-contain scale-[1.5]" />
        </div>
        <div className="relative z-10 max-w-md">
          <h2 className="font-display text-4xl font-bold leading-tight neon-text">Coordinate the city's intelligence.</h2>
          <p className="mt-4 text-sm text-muted-foreground">Multi-agent AI for smart cities, energy grids, utilities, transportation and industrial operators. One command center. Millions of decisions per second.</p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { k: "14,820", v: "Agents" },
              { k: "98.4%", v: "Health" },
              { k: "38ms", v: "Latency" },
            ].map((s) => (
              <div key={s.v} className="glass rounded-lg p-3">
                <div className="font-display text-lg font-bold neon-text">{s.k}</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-10 text-[10px] tracking-widest uppercase text-muted-foreground">© 2026 MeshIntellab Systems</div>
      </div>
      <div className="flex items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex items-center h-16">
            <img src="/logo.png" alt="MeshIntellab logo" className="h-full max-w-[10rem] object-contain scale-[1.35] origin-left" />
          </div>
          <h1 className="font-display text-2xl font-bold neon-text">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8 glass rounded-xl p-6">{children}</div>
          {footer && <div className="mt-6 text-center text-xs text-muted-foreground">{footer}</div>}

        </div>
      </div>
    </div>
  );
}