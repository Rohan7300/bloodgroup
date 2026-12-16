"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Building2 } from "lucide-react";

export default function PartnerLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setLoading(true);
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const response = await fetch("/api/organizations/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not sign in");
      router.replace("/partners/dashboard");
      router.refresh();
    } catch (caught) { setError(caught instanceof Error ? caught.message : "Could not sign in"); }
    finally { setLoading(false); }
  }

  return <main className="admin-login"><form className="login-card" onSubmit={submit}><div className="login-icon"><Building2 size={24}/></div><h1>Organization portal</h1><p>Approved hospitals and NGOs can sign in here.</p><label>Email<input name="email" type="email" required autoComplete="username" /></label><label>Password<input name="password" type="password" required autoComplete="current-password" /></label>{error && <p className="login-error">{error}</p>}<button className="button button-primary" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button><Link href="/partners/register">Apply as a hospital or NGO</Link><Link href="/">Return to website</Link></form></main>;
}
