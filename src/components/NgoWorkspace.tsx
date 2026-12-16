"use client";

import { useEffect, useState } from "react";
import { bloodGroups } from "@/lib/validation";

interface Volunteer { _id: string; fullName: string; mobileNumber: string; email: string; bloodGroup?: string; status: string }
interface Campaign { _id: string; title: string; district: string; startDate: string; endDate: string; status: string; registrationCount: number }

export default function NgoWorkspace() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function load() {
    const [volunteerResponse, campaignResponse] = await Promise.all([fetch("/api/ngos/volunteers", { cache: "no-store" }), fetch("/api/ngos/campaigns", { cache: "no-store" })]);
    if (!volunteerResponse.ok || !campaignResponse.ok) throw new Error("Could not load NGO records");
    const [volunteerData, campaignData] = await Promise.all([volunteerResponse.json(), campaignResponse.json()]);
    setVolunteers(volunteerData.volunteers || []); setCampaigns(campaignData.campaigns || []);
  }

  useEffect(() => { const timer = setTimeout(() => { load().catch((caught) => setError(caught.message)); }, 0); return () => clearTimeout(timer); }, []);

  async function submitVolunteer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setMessage("");
    const form = event.currentTarget;
    const values: Record<string, FormDataEntryValue | boolean> = Object.fromEntries(new FormData(form).entries());
    values.mobileNumber = String(values.mobileNumber || "").replace(/\D/g, "").replace(/^91/, "");
    values.consent = form.elements.namedItem("consent") instanceof HTMLInputElement && (form.elements.namedItem("consent") as HTMLInputElement).checked;
    const response = await fetch("/api/ngos/volunteers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    const data = await response.json();
    if (!response.ok) { setError(data.error || "Could not add volunteer"); return; }
    setMessage(data.message); form.reset(); await load();
  }

  async function submitCampaign(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setMessage("");
    const form = event.currentTarget;
    const values: Record<string, FormDataEntryValue> = Object.fromEntries(new FormData(form).entries());
    values.contactNumber = String(values.contactNumber || "").replace(/\D/g, "").replace(/^91/, "");
    const response = await fetch("/api/ngos/campaigns", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    const data = await response.json();
    if (!response.ok) { setError(data.error || "Could not submit campaign"); return; }
    setMessage(data.message); form.reset(); await load();
  }

  async function setVolunteerStatus(volunteer: Volunteer) {
    const status = volunteer.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";
    const response = await fetch("/api/ngos/volunteers", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ volunteerId: volunteer._id, status }) });
    const data = await response.json();
    if (!response.ok) { setError(data.error || "Could not update volunteer"); return; }
    setMessage(data.message); await load();
  }

  async function cancelCampaign(campaignId: string) {
    const response = await fetch("/api/ngos/campaigns", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ campaignId, action: "CANCEL" }) });
    const data = await response.json();
    if (!response.ok) { setError(data.error || "Could not cancel campaign"); return; }
    setMessage(data.message); await load();
  }

  return (
    <div className="ngo-workspace">
      {(error || message) && <p className={`form-notice ${error ? "error" : "success"}`}>{error || message}</p>}
      <div className="ngo-workspace-grid">
        <form className="donor-form" onSubmit={submitVolunteer}><h2>Add consenting volunteer</h2><p className="partner-help">Volunteer details stay within your NGO account. Obtain permission before adding anyone.</p><div className="field-grid"><label>Full name<input name="fullName" required maxLength={100}/></label><label>Mobile<div className="phone-field"><span>+91</span><input name="mobileNumber" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} required/></div></label><label>Email (optional)<input name="email" type="email"/></label><label>Blood group (optional)<select name="bloodGroup" defaultValue=""><option value="">Not provided</option>{bloodGroups.map((group)=><option key={group}>{group}</option>)}</select></label></div><label className="consent"><input name="consent" type="checkbox" required/><span>Volunteer has consented to be listed and contacted by this NGO.</span></label><button className="button button-primary submit-button">Add volunteer</button></form>
        <form className="donor-form" onSubmit={submitCampaign}><h2>Submit a donation campaign</h2><p className="partner-help">New campaigns require Blood-Bank admin approval before public listing.</p><div className="field-grid"><label>Campaign type<select name="campaignType" required defaultValue=""><option value="" disabled>Select type</option><option value="BLOOD_DONATION_CAMP">Blood donation camp</option><option value="REGISTRATION_DRIVE">Donor registration drive</option><option value="AWARENESS">Blood donation awareness</option><option value="COLLEGE">College campaign</option><option value="NGO">NGO campaign</option><option value="CORPORATE">Corporate donation campaign</option></select></label><label>Target donors<input name="targetDonorCount" type="number" min="0" max="10000" required/></label><label className="full-field">Campaign title<input name="title" required maxLength={140}/></label><label>Location<input name="location" required/></label><label>Start date<input name="startDate" type="date" required/></label><label>End date<input name="endDate" type="date" required/></label><label>Contact person<input name="contactPerson" required/></label><label>Contact mobile<div className="phone-field"><span>+91</span><input name="contactNumber" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} required/></div></label><label className="full-field">Address<textarea name="address" rows={2} required/></label><label className="full-field">Description<textarea name="description" rows={3} required/></label></div><button className="button button-primary submit-button">Submit campaign for review</button></form>
      </div>
      <div className="ngo-lists"><section className="dash-table"><h2>Your volunteers <span className="small-count">{volunteers.length}</span></h2>{volunteers.length ? <div className="ngo-record-list">{volunteers.map((volunteer)=><article key={volunteer._id}><div><strong>{volunteer.fullName}</strong><span>{volunteer.mobileNumber} · {volunteer.email || "No email"} · {volunteer.bloodGroup || "Blood group not provided"}</span></div><button className="view-button" onClick={()=>setVolunteerStatus(volunteer)}>{volunteer.status === "ACTIVE" ? "Set inactive" : "Reactivate"}</button></article>)}</div> : <p>No volunteers have been added.</p>}</section><section className="dash-table"><h2>Your campaigns <span className="small-count">{campaigns.length}</span></h2>{campaigns.length ? <div className="ngo-record-list">{campaigns.map((campaign)=><article key={campaign._id}><div><strong>{campaign.title}</strong><span>{campaign.district} · {campaign.startDate} to {campaign.endDate} · {campaign.status} · {campaign.registrationCount} interested</span></div>{campaign.status !== "CANCELLED" && <button className="reject-button" onClick={()=>cancelCampaign(campaign._id)}>Cancel</button>}</article>)}</div> : <p>No campaigns submitted.</p>}</section></div>
    </div>
  );
}
