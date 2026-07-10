import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthShell } from "@/components/AuthShell";
import { useRef, useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/auth/verify")({
  head: () => ({ meta: [{ title: "Verify — MeshIntellab" }] }),
  component: VerifyPage,
});
function VerifyPage() {
  const nav = useNavigate();
  const [resending, setResending] = useState(false);
  const r0 = useRef<HTMLInputElement>(null); const r1 = useRef<HTMLInputElement>(null);
  const r2 = useRef<HTMLInputElement>(null); const r3 = useRef<HTMLInputElement>(null);
  const r4 = useRef<HTMLInputElement>(null); const r5 = useRef<HTMLInputElement>(null);
  const refs = [r0, r1, r2, r3, r4, r5];
  return (
    <AuthShell title="Verify identity" subtitle="Enter the 6-digit code from your authenticator or email." footer={<Link to="/auth/login" className="text-[var(--cyan)] hover:underline">Cancel</Link>}>
      <form onSubmit={(e) => { e.preventDefault(); nav({ to: "/auth/reset" }); }} className="space-y-5">
        <div className="flex justify-between gap-2">
          {refs.map((r, i) => (
            <input key={i} ref={r} maxLength={1} inputMode="numeric"
              onChange={(e) => { if (e.target.value && i < 5) refs[i + 1].current?.focus(); }}
              className="h-12 w-12 text-center font-display text-lg rounded-md border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] outline-none focus:neon-border" />
          ))}
        </div>
        <button className="w-full px-4 py-2.5 rounded-md bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)] font-medium">Verify & continue</button>
        <p className="text-center text-xs text-muted-foreground">Didn't get it? <button
          type="button"
          disabled={resending}
          onClick={() => {
            setResending(true);
            setTimeout(() => {
              setResending(false);
              toast.success("Verification code resent", { description: "Check your email or authenticator app." });
            }, 900);
          }}
          className="text-[var(--cyan)] hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {resending ? "Resending…" : "Resend"}
        </button></p>
      </form>
    </AuthShell>
  );
}