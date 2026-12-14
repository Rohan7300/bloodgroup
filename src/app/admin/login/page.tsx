"use client";

import Link from "next/link";
import { useState } from "react";
import { LockKeyhole } from "lucide-react";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [forgot, setForgot] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }) });
    const data = await response.json();
    if (!response.ok) { setMessage(data.error || "Login failed"); return; }
    window.location.href = "/admin/dashboard";
  }

  return (
    <main className="admin-login"><form className="login-card" onSubmit={submit}><div className="login-icon"><LockKeyhole size={24}/></div><h1>Administrator login</h1><p>Authorized personnel only.</p><label>Username<input value={username} onChange={(event)=>setUsername(event.target.value)} required placeholder="admin" /></label><label>Password<input value={password} onChange={(event)=>setPassword(event.target.value)} type="password" required placeholder="••••••••" /></label>{message && <p className="login-error">{message}</p>}<button className="button button-primary" type="submit">Sign in</button><button className="forgot-link" type="button" onClick={()=>setForgot(!forgot)}>Forgot password?</button>{forgot && <div className="forgot-note">Demo reset: username <strong>admin</strong> uses the configured dummy password.</div>}<Link href="/">Return to website</Link></form></main>
  );
}
