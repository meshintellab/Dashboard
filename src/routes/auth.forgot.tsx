import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthShell } from "@/components/AuthShell";

export const Route = createFileRoute("/auth/forgot")({
  head: () => ({ meta: [{ title: "Forgot password — MeshIntellab" }] }),
  component: ForgotPage,
});
function ForgotPage() {
  const nav = useNavigate();
  return (
    <AuthShell title="Reset access" subtitle="We'll send a secure recovery link to your work email." footer={<Link to="/auth/login" className="text-[var(--cyan)] hover:underline">Back to sign in</Link>}>
      <form onSubmit={(e) => { e.preventDefault(); nav({ to: "/auth/verify" }); }} className="space-y-4">
        <label className="block">
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Work email</span>
          <input type="email" required placeholder="operator@city.gov" className="mt-1.5 w-full rounded-md border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] px-3 py-2 text-sm outline-none focus:neon-border" />
        </label>
        <button className="w-full px-4 py-2.5 rounded-md bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)] font-medium">Send recovery link</button>
      </form>
    </AuthShell>
  );
}