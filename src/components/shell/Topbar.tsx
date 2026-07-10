import { Bell, Search, Command as CommandIcon, Menu, Settings, Users, Box, LayoutDashboard, BellRing } from "lucide-react";
import { motion } from "framer-motion";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Sidebar } from "./Sidebar";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

export function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  const [user, setUser] = useState<User | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "System Update", desc: "Mesh 2.0 has been deployed successfully.", time: "2m ago", icon: <BellRing className="h-4 w-4 text-cyan-400" /> },
    { id: 2, title: "New Agent Registered", desc: "Agent Alpha joined the network.", time: "1h ago", icon: <Box className="h-4 w-4 text-pink-400" /> },
    { id: 3, title: "High CPU Usage", desc: "Node cluster 3 is under heavy load.", time: "3h ago", icon: <Settings className="h-4 w-4 text-amber-400" /> },
  ]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const getInitials = (name: string | null, email: string | null) => {
    if (name) return name.substring(0, 2).toUpperCase();
    if (email) return email.substring(0, 2).toUpperCase();
    return "SA";
  };

  const markAllAsRead = () => {
    setNotifications([]);
  };

  return (
    <header className="sticky top-0 z-20 glass border-b border-cyan/15">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 md:px-6 h-16">
        <div className="min-w-0 flex items-center gap-3">
          <Sheet>
            <SheetTrigger asChild>
              <button className="md:hidden relative h-9 w-9 grid place-items-center rounded-md glass hover:neon-border transition shrink-0">
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-64 border-r border-cyan/20 bg-[oklch(0.12_0.02_220)]">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <Sidebar />
            </SheetContent>
          </Sheet>
          <div className="min-w-0">
            <h1 className="font-display text-base md:text-lg font-bold tracking-wider neon-text truncate">{title}</h1>
            {subtitle && <p className="text-xs text-muted-foreground truncate">{subtitle}</p>}
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <button 
            onClick={() => setSearchOpen(true)}
            className="hidden md:flex items-center gap-2 glass rounded-md px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:neon-border transition cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search mesh…</span>
            <kbd className="ml-2 inline-flex items-center gap-1 rounded border border-cyan/20 px-1.5 py-0.5 text-[10px]"><CommandIcon className="h-3 w-3" />K</kbd>
          </button>
          
          <Popover>
            <PopoverTrigger asChild>
              <button className="relative h-9 w-9 grid place-items-center rounded-md glass hover:neon-border transition cursor-pointer">
                <Bell className="h-4 w-4" />
                {notifications.length > 0 && (
                  <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.8 }} className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[var(--pink)]" />
                )}
              </button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80 glass border-cyan/20 p-0">
              <div className="p-4 border-b border-cyan/10">
                <h4 className="font-display font-medium text-sm">Notifications</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {notifications.length === 0 ? "You're all caught up." : `You have ${notifications.length} unread message${notifications.length === 1 ? '' : 's'}.`}
                </p>
              </div>
              <div className="max-h-[300px] overflow-y-auto p-2 flex flex-col gap-1">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-sm text-muted-foreground">No new notifications</div>
                ) : (
                  notifications.map((n) => (
                    <button key={n.id} className="flex items-start gap-3 p-2 rounded-md hover:bg-cyan/10 transition text-left cursor-pointer">
                      <div className="mt-0.5">{n.icon}</div>
                      <div>
                        <p className="text-sm font-medium">{n.title}</p>
                        <p className="text-xs text-muted-foreground">{n.desc}</p>
                        <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                      </div>
                    </button>
                  ))
                )}
              </div>
              {notifications.length > 0 && (
                <div className="p-2 border-t border-cyan/10">
                  <button onClick={markAllAsRead} className="w-full py-1.5 text-xs text-center text-cyan-400 hover:text-cyan-300 transition cursor-pointer">Mark all as read</button>
                </div>
              )}
            </PopoverContent>
          </Popover>

          <CommandDialog open={searchOpen} onOpenChange={setSearchOpen}>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Suggestions">
                <CommandItem onSelect={() => { window.location.href = "/"; setSearchOpen(false); }} className="cursor-pointer">
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  <span>Dashboard</span>
                </CommandItem>
                <CommandItem onSelect={() => { window.location.href = "/agents"; setSearchOpen(false); }} className="cursor-pointer">
                  <Box className="mr-2 h-4 w-4" />
                  <span>Agents</span>
                </CommandItem>
                <CommandItem onSelect={() => { window.location.href = "/users"; setSearchOpen(false); }} className="cursor-pointer">
                  <Users className="mr-2 h-4 w-4" />
                  <span>Users</span>
                </CommandItem>
              </CommandGroup>
              <CommandGroup heading="Settings">
                <CommandItem onSelect={() => { window.location.href = "/settings"; setSearchOpen(false); }} className="cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </CommandDialog>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 glass rounded-md pl-1 pr-3 py-1 hover:neon-border transition text-left cursor-pointer">
                <div className="h-7 w-7 rounded-md bg-gradient-to-br from-[var(--cyan)] to-[var(--magenta)] grid place-items-center font-display text-[10px] font-bold text-[oklch(0.18_0.025_200)] shrink-0">
                  {getInitials(user?.displayName ?? null, user?.email ?? null)}
                </div>
                <div className="hidden sm:block text-xs leading-tight">
                  <div className="font-medium truncate max-w-[120px]">{user?.displayName || "Admin User"}</div>
                  <div className="text-muted-foreground text-[10px] truncate max-w-[120px]">{user?.email || "Super Admin"}</div>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 glass border-cyan/20">
              <DropdownMenuItem className="cursor-pointer" onClick={() => { window.location.href = "/users"; }}>
                My Account
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer" onClick={() => { window.location.href = "/settings"; }}>
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-cyan/10" />
              <DropdownMenuItem className="cursor-pointer" onClick={async () => {
                await import("firebase/auth").then(({ signOut }) => signOut(auth));
                window.location.href = "/auth/login";
              }}>
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}