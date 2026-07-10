import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthShell } from "@/components/AuthShell";
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

export const Route = createFileRoute("/auth/register")({
  head: () => ({ meta: [{ title: "Create account — MeshIntellab" }] }),
  component: Register,
});

function Register() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[^A-Za-z0-9]/.test(password);

    if (password.length < 8 || !hasUpperCase || !hasLowerCase || !hasNumber || !hasSpecialChar) {
      setError("Password must be at least 8 characters long and include an uppercase letter, lowercase letter, number, and special character.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      nav({ to: "/overview" });
    } catch (err: any) {
      if (err.code === 'auth/email-already-in-use') {
        try {
          // Attempt to sign in if the account already exists
          const { signInWithEmailAndPassword } = await import("firebase/auth");
          await signInWithEmailAndPassword(auth, email, password);
          nav({ to: "/overview" }); // Go to dashboard if login succeeds
        } catch (loginErr: any) {
          setError("Email already in use. Please sign in instead.");
          setLoading(false);
        }
      } else {
        setError(err.message || "Failed to create account");
        setLoading(false);
      }
    }
  };

  return (
    <AuthShell
      title="Request enterprise access"
      subtitle="Provision your organization's coordination workspace."
      footer={<>Already onboarded? <Link to="/auth/login" className="text-[var(--cyan)] hover:underline">Sign in</Link></>}
    >
      <form onSubmit={handleRegister} className="space-y-3">
        {error && <div className="text-red-500 text-sm text-center">{error}</div>}
        <Field label="Organization" placeholder="Enter organization name" />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Full name" placeholder="Enter full name" />
          <Field label="Phone" placeholder="Enter phone number" />
        </div>
        <Field label="Work email" type="email" placeholder="Enter work email" value={email} onChange={(e: any) => setEmail(e.target.value)} required />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Password" type="password" placeholder="••••••••" value={password} onChange={(e: any) => setPassword(e.target.value)} required />
          <Field label="Confirm" type="password" placeholder="••••••••" value={confirmPassword} onChange={(e: any) => setConfirmPassword(e.target.value)} required />
        </div>
        <label className="flex items-start gap-2 text-xs text-muted-foreground">
          <input type="checkbox" className="mt-0.5 accent-[var(--cyan)]" required /> I agree to MeshIntellab's enterprise terms.
        </label>
        <button disabled={loading} className="w-full px-4 py-2.5 rounded-md bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)] font-medium hover:opacity-90 transition disabled:opacity-60">
          {loading ? "Provisioning…" : "Create workspace"}
        </button>
      </form>
    </AuthShell>
  );
}

function Field({ label, ...rest }: any) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
      <input {...rest} className="mt-1.5 w-full rounded-md border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] px-3 py-2 text-sm outline-none focus:neon-border placeholder:text-muted-foreground/60" />
    </label>
  );
}