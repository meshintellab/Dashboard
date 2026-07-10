import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthShell } from "@/components/AuthShell";
import { useState } from "react";
import { Mail, Lock } from "lucide-react";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";

export const Route = createFileRoute("/auth/login")({
  head: () => ({ meta: [{ title: "Sign in — MeshIntellab" }] }),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      nav({ to: "/overview" });
    } catch (err: any) {
      setError(err.message || "Failed to sign in");
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      await signInWithPopup(auth, googleProvider);
      nav({ to: "/overview" });
    } catch (err: any) {
      setError(err.message || "Failed to sign in with Google");
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Sign in"
      subtitle="Access the MeshIntellab command center."
      footer={<>No account? <Link to="/auth/register" className="text-[var(--cyan)] hover:underline">Create account</Link></>}
    >
      <form
        onSubmit={handleLogin}
        className="space-y-4"
      >
        {error && <div className="text-red-500 text-sm text-center">{error}</div>}
        <Field icon={<Mail className="h-4 w-4" />} label="Email" type="email" placeholder="operator@city.gov" value={email} onChange={(e: any) => setEmail(e.target.value)} required />
        <Field icon={<Lock className="h-4 w-4" />} label="Password" type="password" placeholder="••••••••" value={password} onChange={(e: any) => setPassword(e.target.value)} required />
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-muted-foreground">
            <input type="checkbox" className="accent-[var(--cyan)]" defaultChecked /> Remember me · enable MFA
          </label>
          <Link to="/auth/forgot" className="text-[var(--cyan)] hover:underline">Forgot?</Link>
        </div>
        <button disabled={loading} type="submit" className="w-full px-4 py-2.5 rounded-md bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-[oklch(0.16_0.02_210)] font-medium hover:opacity-90 transition disabled:opacity-60">
          {loading ? "Authenticating mesh…" : "Sign in"}
        </button>
        <div className="relative my-2 text-center text-[10px] uppercase tracking-widest text-muted-foreground">
          <span className="px-2 bg-transparent relative z-10">or continue with</span>
          <span className="absolute inset-x-0 top-1/2 h-px bg-cyan/15" />
        </div>
        <div className="grid gap-2">
          <button type="button" onClick={handleGoogleLogin} disabled={loading} className="w-full flex items-center justify-center px-3 py-2 rounded-md glass hover:neon-border text-xs transition">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 mr-2">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </button>
        </div>
      </form>
    </AuthShell>
  );
}

function Field({ icon, label, ...rest }: any) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
      <div className="mt-1.5 flex items-center gap-2 rounded-md border border-cyan/20 bg-[oklch(0.18_0.025_200_/_0.5)] px-3 py-2 focus-within:neon-border transition">
        <span className="text-muted-foreground">{icon}</span>
        <input {...rest} className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60" />
      </div>
    </label>
  );
}