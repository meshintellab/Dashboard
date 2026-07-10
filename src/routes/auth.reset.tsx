import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthShell } from "@/components/AuthShell";

export const Route = createFileRoute("/auth/reset")({
  head: () => ({ meta: [{ title: "Reset password — MeshIntellab" }] }),
  component: ResetPage,
});
function ResetPage() {
  const nav = useNavigate();
  return (
    <AuthShell title="Set new password" subtitle="Choose a strong password. MFA stays enabled." footer={<Link to="/auth/login" className="text-[var(--cyan)] hover:underline">Back to sign in</Link>}>
      <form onSubmit={(e) => { e.preventDefault(); nav({ to: "/overview" }); }} className="space-y-3">
        {["New password", "Confirm password"].map((l) => (
          <label key={l} className="block">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{l}</span>
            <input type="password" required className="mt-1.5 w-full rounded-md border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] px-3 py-2 text-sm outline-none focus:neon-border" />
          </label>
        ))}
        <button className="w-full mt-2 px-4 py-2.5 rounded-md bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)] font-medium">Update password & enter</button>
      </form>
    </AuthShell>
  );
}