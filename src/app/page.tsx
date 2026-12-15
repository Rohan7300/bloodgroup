import Link from "next/link";
import { ArrowRight, HeartPulse, Search, ShieldCheck, Users } from "lucide-react";
import AwarenessFilm from "@/components/AwarenessFilm";

const stats = [
  ["1,240+", "Registered donors"],
  ["8", "Blood groups"],
  ["13", "Uttarakhand districts"],
  ["24/7", "Community support"],
];

export default function Home() {
  return (
    <main>
      <section className="hero-grid relative overflow-hidden">
        <div className="mx-auto grid min-h-[680px] max-w-[1200px] items-center gap-12 px-5 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
          <div className="relative z-10 max-w-2xl">
            <div className="eyebrow"><HeartPulse size={15} /> Donate. Connect. Save.</div>
            <h1>Welcome to Blood Group <span>We Care About Your Family</span></h1>
            <p className="hero-copy">Every drop counts. Connect with blood donors, help people in emergencies, and become someone&apos;s reason to smile.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="button button-primary" href="/register">Become a Donor <ArrowRight size={18} /></Link>
              <Link className="button button-secondary" href="/donors"><Search size={18} /> Find Blood Donors</Link>
              <Link className="button button-secondary" href="/need-blood">Request Blood</Link>
            </div>
            <div className="trust-row">
              <span><ShieldCheck size={18} /> Private & secure</span>
              <span><Users size={18} /> Community verified</span>
            </div>
          </div>

          <div className="drop-stage" aria-label="Animated blood drop illustration">
            <div className="orbit orbit-one"><span>O+</span></div>
            <div className="orbit orbit-two"><span>A+</span></div>
            <div className="orbit orbit-three"><HeartPulse size={22} /></div>
            <div className="blood-drop"><div className="drop-shine" /></div>
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 px-5 lg:grid-cols-4 lg:px-8">
          {stats.map(([value, label]) => (
            <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>

      <AwarenessFilm />
      <section className="section-shell">
        <div className="section-heading">
          <div><span className="kicker">Find a match</span><h2>Search donors by blood group</h2></div>
          <Link className="text-link" href="/donors">View all donors <ArrowRight size={16} /></Link>
        </div>
        <div className="blood-grid">
          {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => (
            <Link href={`/donors?bloodGroup=${encodeURIComponent(group)}`} className="blood-card" key={group}>
              <span className="blood-icon">●</span><strong>{group}</strong><small>Find donors</small>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
