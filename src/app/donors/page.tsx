"use client";

import { useEffect, useState } from "react";
import { BadgeCheck, MapPin, Search } from "lucide-react";

interface PublicDonor { id: string; fullName: string; bloodGroup: string; state: string; city: string; verificationLevel: string; verificationDisclaimer: string }

export default function DonorsPage() {
  const [donors, setDonors] = useState<PublicDonor[]>([]);
  const [name, setName] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");

  useEffect(() => {
    const params = new URLSearchParams();
    if (name) params.set("name", name);
    if (bloodGroup) params.set("bloodGroup", bloodGroup);
    if (city) params.set("city", city);
    fetch(`/api/donors?${params}`).then((response) => response.json()).then(setDonors).catch(() => setDonors([]));
  }, [name, bloodGroup, city]);

  return (
    <main className="inner-page">
      <section className="page-banner"><div><span className="kicker">Donor directory</span><h1>Find a blood donor</h1><p>Public profiles show only the information needed for initial connection.</p></div></section>
      <section className="directory-shell">
        <div className="directory-filters">
          <label className="search-field"><Search size={18}/><input value={name} onChange={(event)=>setName(event.target.value)} placeholder="Search by donor name" /></label>
          <select value={bloodGroup} onChange={(event)=>setBloodGroup(event.target.value)} aria-label="Blood group"><option value="">All blood groups</option>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map((group)=><option key={group}>{group}</option>)}</select>
          <select value={city} onChange={(event)=>setCity(event.target.value)} aria-label="City"><option value="">All Uttarakhand cities</option>{["Dehradun","Haridwar","Rishikesh","Haldwani","Nainital","Roorkee","Almora","Pauri","Pithoragarh","Chamoli","Tehri","Bageshwar","Champawat","Uttarkashi"].map((item)=><option key={item}>{item}</option>)}</select>
        </div>
        <div className="directory-count">{donors.length} public donor{donors.length === 1 ? "" : "s"}</div>
        <div className="donor-grid">
          {donors.map((donor)=>(
            <article className="donor-card" key={donor.id}><div className="donor-avatar">{donor.fullName.split(" ").map((part)=>part[0]).join("").slice(0,2)}</div><div><h2>{donor.fullName}</h2><p><span className="group-chip">{donor.bloodGroup}</span></p><p className="donor-state"><MapPin size={15}/>{donor.city}, Uttarakhand</p><p className="verification-badge" title={donor.verificationDisclaimer}>{donor.verificationLevel === "ADMIN_VERIFIED" ? <><BadgeCheck size={14}/> Admin verified <span>Not medical eligibility</span></> : "Registered donor"}</p></div></article>
          ))}
        </div>
      </section>
    </main>
  );
}
