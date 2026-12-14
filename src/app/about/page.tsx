import { HeartPulse, ShieldCheck, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="inner-page">
      <section className="page-banner"><div><span className="kicker">About us</span><h1>Connection can save a life</h1><p>Blood-Bank makes it easier for communities to find willing blood donors.</p></div></section>
      <section className="content-shell">
        <div className="about-grid">
          <article><Users size={28}/><h2>Who we are</h2><p>A community-focused donor connection platform built around clarity, dignity, and privacy.</p></article>
          <article><HeartPulse size={28}/><h2>Our mission</h2><p>Connect people who need blood with people willing to donate and strengthen emergency readiness.</p></article>
          <article><ShieldCheck size={28}/><h2>Our commitment</h2><p>Protect sensitive donor information and never expose private details in public listings or APIs.</p></article>
        </div>
      </section>
    </main>
  );
}
