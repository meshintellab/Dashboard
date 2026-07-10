import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Cpu, Bot, Building2, Zap, TrainFront, Droplets, Factory,
  Radio, FlaskConical, BarChart3, Bell, FileBarChart, Plug, KeyRound, Settings,
  Users, CreditCard, LifeBuoy, Network, Brain, Activity, LogOut,
} from "lucide-react";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { toast } from "sonner";

const nav = [
  { group: "Command", items: [
    { to: "/overview", label: "Overview", icon: LayoutDashboard },
    { to: "/infrastructure", label: "Infrastructure Control", icon: Cpu },
    { to: "/agents", label: "AI Agents", icon: Bot },
    { to: "/coordination", label: "Coordination Engine", icon: Network },
    { to: "/copilot", label: "AI Copilot", icon: Brain },
  ]},
  { group: "Domains", items: [
    { to: "/smart-city", label: "Smart City", icon: Building2 },
    { to: "/energy", label: "Energy Systems", icon: Zap },
    { to: "/transportation", label: "Transportation", icon: TrainFront },
    { to: "/utilities", label: "Utilities", icon: Droplets },
    { to: "/industrial", label: "Industrial Systems", icon: Factory },
    { to: "/iot", label: "IoT Network", icon: Radio },
  ]},
  { group: "Intelligence", items: [
    { to: "/simulations", label: "Simulations", icon: FlaskConical },
    { to: "/analytics", label: "Analytics", icon: BarChart3 },
    { to: "/decisions", label: "AI Decisions", icon: Activity },
    { to: "/alerts", label: "Alerts", icon: Bell },
    { to: "/reports", label: "Reports", icon: FileBarChart },
  ]},
  { group: "Platform", items: [
    { to: "/integrations", label: "Integrations", icon: Plug },
    { to: "/api", label: "API Management", icon: KeyRound },
    { to: "/users", label: "Users", icon: Users },
    { to: "/billing", label: "Billing", icon: CreditCard },
    { to: "/settings", label: "Settings", icon: Settings },
    { to: "/support", label: "Support", icon: LifeBuoy },
  ]},
] as const;

export function Sidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Logged out successfully");
      navigate({ to: "/" });
    } catch (error) {
      toast.error("Failed to log out");
    }
  };

  return (
    <aside className="flex w-64 shrink-0 flex-col glass border-r border-cyan/20 sticky top-0 h-screen overflow-hidden">
      <Link to="/overview" className="flex items-center justify-center px-0 h-28 border-b border-cyan/15">
        <img src="/logo.png" alt="MeshIntellab logo" className="h-full w-full max-w-[10rem] object-contain scale-[1.35]" />
      </Link>
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {nav.map((g) => (
          <div key={g.group}>
            <div className="px-3 mb-2 text-[10px] font-semibold tracking-[0.25em] uppercase text-muted-foreground">{g.group}</div>
            <ul className="space-y-0.5">
              {g.items.map((it) => {
                const active = path === it.to;
                const Icon = it.icon;
                return (
                  <li key={it.to}>
                    <Link to={it.to} className={`relative flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${active ? "text-[var(--cyan)] bg-[oklch(0.85_0.17_190_/_0.08)]" : "text-foreground/75 hover:text-[var(--cyan)] hover:bg-[oklch(0.85_0.17_190_/_0.05)]"}`}>
                      {active && <motion.span layoutId="sidebar-active" className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-[var(--cyan)] shadow-[0_0_10px_var(--cyan)]" />}
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{it.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <div className="mt-4 border-t border-cyan/15 pt-4">
          <button 
            onClick={handleLogout}
            className="w-full relative flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors text-foreground/75 hover:text-red-400 hover:bg-red-500/10"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <span className="truncate">Log Out</span>
          </button>
        </div>
      </nav>
      <div className="p-3 border-t border-cyan/15">
        <div className="glass rounded-lg p-3 flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-400 pulse-dot" />
          <div className="text-xs">
            <div className="font-medium">All systems nominal</div>
            <div className="text-muted-foreground">Mesh sync 38ms</div>
          </div>
        </div>
      </div>
    </aside>
  );
}