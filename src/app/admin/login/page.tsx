"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LockKeyhole } from "lucide-react";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }) });
    const data = await response.json();
    if (!response.ok) { setMessage(data.error || "Login failed"); return; }
    router.replace("/admin/dashboard");
    router.refresh();
  }

  return (
    <main className="admin-login"><form className="login-card" onSubmit={submit}><div className="login-icon"><LockKeyhole size={24}/></div><h1>Administrator login</h1><p>Authorized personnel only.</p><label>Username<input value={username} onChange={(event)=>setUsername(event.target.value)} required autoComplete="username" maxLength={64} /></label><label>Password<input value={password} onChange={(event)=>setPassword(event.target.value)} type="password" required autoComplete="current-password" maxLength={200} /></label>{message && <p className="login-error">{message}</p>}<button className="button button-primary" type="submit">Sign in</button><p className="forgot-note">Forgot your password? Ask the site owner to reset it.</p><Link href="/">Return to website</Link></form></main>
  );
}
