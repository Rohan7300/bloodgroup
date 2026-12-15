"use client";

import { useEffect, useState } from "react";
import { CalendarDays, MapPin } from "lucide-react";

interface Campaign { _id: string; campaignType: string; title: string; description: string; location: string; address: string; startDate: string; endDate: string; targetDonorCount: number; organizationName: string; district: string; contactPerson: string; contactNumber: string }
const districts = ["Almora","Bageshwar","Chamoli","Champawat","Dehradun","Haridwar","Nainital","Pauri Garhwal","Pithoragarh","Rudraprayag","Tehri Garhwal","Udham Singh Nagar","Uttarkashi"];

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [district, setDistrict] = useState("");
  const [error, setError] = useState("");
  const [selectedCampaign, setSelectedCampaign] = useState("");
  const [registrationMessage, setRegistrationMessage] = useState("");
  const [registrationError, setRegistrationError] = useState("");

  useEffect(() => {
    const query = district ? `?district=${encodeURIComponent(district)}` : "";
    fetch(`/api/campaigns${query}`, { cache: "no-store" }).then((response) => response.json()).then((data) => setCampaigns(data.campaigns || [])).catch(() => setError("Campaigns are temporarily unavailable"));
  }, [district]);

  async function registerInterest(event: React.FormEvent<HTMLFormElement>, campaignId: string) {
    event.preventDefault(); setRegistrationError(""); setRegistrationMessage("");
    const form = event.currentTarget;
    const values: Record<string, FormDataEntryValue | boolean> = Object.fromEntries(new FormData(form).entries());
    values.campaignId = campaignId;
    values.mobileNumber = String(values.mobileNumber || "").replace(/\D/g, "").replace(/^91/, "");
    values.consent = form.elements.namedItem("consent") instanceof HTMLInputElement && (form.elements.namedItem("consent") as HTMLInputElement).checked;
    const response = await fetch("/api/campaign-registrations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    const data = await response.json();
    if (!response.ok) { setRegistrationError(data.error || "Could not register interest"); return; }
    setRegistrationMessage(data.message); form.reset();
  }

  return (
    <main className="inner-page">
      <section className="page-banner"><div><span className="kicker">Local community events</span><h1>Donation campaigns</h1><p>Browse admin-approved blood donation camps and donor registration drives in Uttarakhand.</p></div></section>
      <section className="content-shell">
        <label className="campaign-filter">Filter by district<select value={district} onChange={(event)=>setDistrict(event.target.value)}><option value="">All Uttarakhand</option>{districts.map((item)=><option key={item}>{item}</option>)}</select></label>
        {error && <p className="form-notice error">{error}</p>}
        {registrationError && <p className="form-notice error">{registrationError}</p>}{registrationMessage && <p className="form-notice success">{registrationMessage}</p>}
        <div className="campaign-grid">{campaigns.length ? campaigns.map((campaign)=><article className="campaign-card" key={campaign._id}><span className="kicker">{campaign.organizationName} · {campaign.campaignType.replaceAll("_", " ")}</span><h2>{campaign.title}</h2><p>{campaign.description}</p><div className="campaign-meta"><span><MapPin size={15}/>{campaign.location}, {campaign.district}</span><span><CalendarDays size={15}/>{campaign.startDate} – {campaign.endDate}</span></div><p className="campaign-address">{campaign.address}</p><a className="button button-secondary" href={`tel:+91${campaign.contactNumber}`}>Contact {campaign.contactPerson}</a>{selectedCampaign === campaign._id ? <form className="campaign-interest-form" onSubmit={(event)=>registerInterest(event,campaign._id)}><h3>Register your interest</h3><label>Full name<input name="fullName" required maxLength={100}/></label><label>Email<input name="email" type="email" required/></label><label>Mobile<div className="phone-field"><span>+91</span><input name="mobileNumber" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} required/></div></label><label className="consent"><input name="consent" type="checkbox" required/><span>I agree to share my contact details with this campaign organizer for this event.</span></label><div className="campaign-form-actions"><button className="button button-primary">Submit interest</button><button type="button" className="view-button" onClick={()=>setSelectedCampaign("")}>Close</button></div></form> : <button type="button" className="campaign-interest-open" onClick={()=>{setRegistrationError("");setRegistrationMessage("");setSelectedCampaign(campaign._id)}}>Register interest</button>}</article>) : <div className="campaign-empty"><h2>No approved upcoming campaigns</h2><p>Check back later for local donor drives and awareness events.</p></div>}</div>
      </section>
    </main>
  );
}
