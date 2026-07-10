import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell/AppShell";
import { Panel } from "@/components/ui/panel";
import { PageHeader } from "@/components/PageHeader";
import { Plus, Edit3, Trash2, CheckCircle, XCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";

export const Route = createFileRoute("/users")({
  head: () => ({ meta: [{ title: "Users — MeshIntellab" }] }),
  component: UsersPage,
});

const ROLES = ["Super Admin", "Infrastructure Manager", "Operations Analyst", "Viewer"] as const;

function UsersPage() {
  const [users, setUsers] = useState([
    { name: "Sanjana Acharya", email: "sanjana@city.gov", role: "Super Admin", last: "Now" },
    { name: "Marcus Chen", email: "marcus@city.gov", role: "Infrastructure Manager", last: "12m ago" },
    { name: "Aisha Rahman", email: "aisha@city.gov", role: "Operations Analyst", last: "1h ago" },
    { name: "Diego Alvarez", email: "diego@utility.com", role: "Operations Analyst", last: "2h ago" },
    { name: "Hanna Müller", email: "hanna@energy.eu", role: "Infrastructure Manager", last: "4h ago" },
    { name: "Yuki Tanaka", email: "yuki@transit.jp", role: "Viewer", last: "1d ago" },
  ]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.email) {
        setUsers(prev => {
          if (prev.some(u => u.email === user.email)) return prev;
          return [{
            name: user.displayName || "Admin User",
            email: user.email!,
            role: "Super Admin",
            last: "Now"
          }, ...prev];
        });
      }
    });
    return () => unsubscribe();
  }, []);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [invitingUser, setInvitingUser] = useState(false);
  const [editingUser, setEditingUser] = useState<{ name: string; email: string; role: string } | null>(null);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleInviteUser = () => {
    setInvitingUser(true);
  };

  const handleEditUser = (userName: string) => {
    const user = users.find(u => u.name === userName);
    if (user) {
      setEditingUser(user);
    }
  };

  const handleDeleteUser = (userName: string) => {
    setUsers(users.filter(u => u.name !== userName));
    showNotification('success', `User ${userName} deleted`);
  };

  const closeInvite = () => {
    setInvitingUser(false);
  };

  const inviteUser = () => {
    const name = (document.getElementById('userName') as HTMLInputElement)?.value || 'New User';
    const email = (document.getElementById('userEmail') as HTMLInputElement)?.value || 'user@example.com';
    const role = (document.getElementById('userRole') as HTMLSelectElement)?.value || 'Viewer';
    setUsers([...users, { name, email, role, last: "Invited" }]);
    showNotification('success', `Invitation sent to ${email}`);
    setInvitingUser(false);
  };

  const closeEdit = () => {
    setEditingUser(null);
  };

  const saveUserEdit = () => {
    if (!editingUser) return;
    const name = (document.getElementById('editUserName') as HTMLInputElement)?.value || editingUser.name;
    const email = (document.getElementById('editUserEmail') as HTMLInputElement)?.value || editingUser.email;
    const role = (document.getElementById('editUserRole') as HTMLSelectElement)?.value || editingUser.role;
    setUsers(users.map(u => u.name === editingUser.name ? { ...u, name, email, role } : u));
    showNotification('success', `User ${name} updated successfully`);
    setEditingUser(null);
  };

  return (
    <AppShell title="User Management" subtitle="Users, roles, permissions, audit logs">
      {notification && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg border ${notification.type === 'success' ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/20 border-rose-500/30 text-rose-300'}`}>
          {notification.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
          <span className="text-sm">{notification.message}</span>
        </div>
      )}
      <PageHeader eyebrow="Platform" title="Users & Roles" description="Role-based access control across the mesh" action={
        <button onClick={handleInviteUser} className="flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-md bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)]"><Plus className="h-3.5 w-3.5" />Invite user</button>
      } />
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Panel title="Members">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-left text-muted-foreground uppercase tracking-widest text-[10px]">
                <th className="py-2 pr-3">User</th><th className="py-2 pr-3">Role</th><th className="py-2 pr-3">Last active</th><th></th>
              </tr>
            </thead>
            <tbody>
              {users.map((u: any) => (
                <tr key={u.email} className="border-t border-cyan/10">
                  <td className="py-2 pr-3">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-md bg-gradient-to-br from-[var(--cyan)] to-[var(--magenta)] grid place-items-center text-[10px] font-bold text-[oklch(0.16_0.02_210)]">{u.name.split(" ").map((p: any) => p[0]).join("")}</div>
                      <div><div>{u.name}</div><div className="text-[10px] text-muted-foreground">{u.email}</div></div>
                    </div>
                  </td>
                  <td className="py-2 pr-3">
                    <span className={`text-[10px] px-2 py-0.5 rounded ${u.role === "Super Admin" ? "bg-[var(--pink)]/20 text-[var(--pink)]" : u.role === "Infrastructure Manager" ? "bg-[var(--cyan)]/15 text-[var(--cyan)]" : u.role === "Operations Analyst" ? "bg-amber-500/15 text-amber-300" : "bg-muted text-muted-foreground"}`}>{u.role}</span>
                  </td>
                  <td className="py-2 pr-3 text-muted-foreground">{u.last}</td>
                  <td className="py-2 pr-3">
                    <div className="flex gap-1 justify-end">
                      <button onClick={() => handleEditUser(u.name)} className="h-7 w-7 grid place-items-center rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.08)]"><Edit3 className="h-3 w-3" /></button>
                      <button onClick={() => handleDeleteUser(u.name)} className="h-7 w-7 grid place-items-center rounded border border-rose-500/30 hover:bg-rose-500/10"><Trash2 className="h-3 w-3 text-rose-300" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
        <div className="space-y-4">
          <Panel title="Roles">
            <ul className="space-y-2 text-xs">
              {ROLES.map((r) => (
                <li key={r} className="flex items-center justify-between border-b border-cyan/10 pb-2 last:border-0">
                  <span>{r}</span>
                  <span className="text-muted-foreground">{r === "Super Admin" ? "Full system" : r === "Infrastructure Manager" ? "Manage city" : r === "Operations Analyst" ? "Monitor" : "Read only"}</span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Audit log">
            <ul className="space-y-1.5 text-[11px] text-muted-foreground">
              <li><span className="text-[var(--cyan)]">12:42</span> · sanjana@city.gov assigned role Super Admin to marcus@city.gov</li>
              <li><span className="text-[var(--cyan)]">12:01</span> · diego@utility.com signed in from 192.0.2.14</li>
              <li><span className="text-[var(--cyan)]">10:18</span> · API key 'prod-orchestrator' rotated</li>
              <li><span className="text-[var(--cyan)]">09:30</span> · webhook 'industrial.failures' paused</li>
            </ul>
          </Panel>
        </div>
      </div>
      {invitingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-[oklch(0.18_0.025_200)] border border-cyan/20 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-2">Invite New User</h3>
            <div className="space-y-4 text-sm">
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Name</label>
                <input id="userName" type="text" className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm" placeholder="Enter full name" />
              </div>
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Email</label>
                <input id="userEmail" type="email" className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm" placeholder="user@example.com" />
              </div>
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Role</label>
                <select id="userRole" className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm">
                  <option>Viewer</option>
                  <option>Operations Analyst</option>
                  <option>Infrastructure Manager</option>
                  <option>Super Admin</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-6 justify-end">
              <button onClick={closeInvite} className="text-xs px-4 py-2 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.06)]">Cancel</button>
              <button onClick={inviteUser} className="text-xs px-4 py-2 rounded bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)]">Send Invite</button>
            </div>
          </div>
        </div>
      )}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-[oklch(0.18_0.025_200)] border border-cyan/20 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-2">Edit User</h3>
            <div className="space-y-4 text-sm">
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Name</label>
                <input id="editUserName" type="text" defaultValue={editingUser.name} className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm" />
              </div>
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Email</label>
                <input id="editUserEmail" type="email" defaultValue={editingUser.email} className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm" />
              </div>
              <div>
                <label className="text-muted-foreground text-xs uppercase tracking-widest">Role</label>
                <select id="editUserRole" defaultValue={editingUser.role} className="w-full mt-1 p-2 rounded border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] text-sm">
                  <option>Viewer</option>
                  <option>Operations Analyst</option>
                  <option>Infrastructure Manager</option>
                  <option>Super Admin</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-6 justify-end">
              <button onClick={closeEdit} className="text-xs px-4 py-2 rounded border border-cyan/20 hover:bg-[oklch(0.85_0.17_190_/_0.06)]">Cancel</button>
              <button onClick={saveUserEdit} className="text-xs px-4 py-2 rounded bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)]">Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}