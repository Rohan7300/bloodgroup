"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, ClipboardList, LogOut } from "lucide-react";
import NgoWorkspace from "@/components/NgoWorkspace";

interface Organization { _id: string; organizationType: "HOSPITAL" | "NGO"; name: string; contactPerson: string; email: string; mobileNumber: string; state: string; district: string; city: string; status: string }
interface BloodRequest { _id: string; bloodGroup: string; unitsRequired: number; urgency: string; requiredDate: string; status: string; createdAt: string }

export default function OrganizationDashboardPage() {
  const router = useRouter();
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadPortal() {
    const response = await fetch("/api/organizations/me", { cache: "no-store" });
    if (!response.ok) throw new Error("Please sign in with an approved organization account");
    const data = await response.json();
    setOrganization(data.organization);
    if (data.organization.organizationType === "HOSPITAL") {
      const requestResponse = await fetch("/api/hospitals/requests", { cache: "no-store" });
      if (requestResponse.ok) setRequests((await requestResponse.json()).requests || []);
    }
  }

  useEffect(() => { const timer = setTimeout(() => { loadPortal().catch((caught) => setError(caught.message)).finally(() => setLoading(false)); }, 0); return () => clearTimeout(timer); }, []);

  async function createRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setNotice("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    values.publicContactNumber = String(values.publicContactNumber || "").replace(/\D/g, "").replace(/^91/, "");
    const response = await fetch("/api/hospitals/requests", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    const data = await response.json();
    if (!response.ok) { setError(data.error || "Could not submit request"); return; }
    setNotice(data.message); form.reset(); await loadPortal();
  }

  async function cancelRequest(requestId: string) {
    setError(""); setNotice("");
    const response = await fetch("/api/hospitals/requests", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ requestId, action: "CANCEL" }) });
    const data = await response.json();
    if (!response.ok) { setError(data.error || "Could not cancel request"); return; }
    setNotice(data.message); await loadPortal();
  }

  async function signOut() {
    await fetch("/api/organizations/logout", { method: "POST" });
    router.replace("/partners/login"); router.refresh();
  }

  if (loading) return <main className="content-shell"><p>Loading organization portal...</p></main>;
  if (!organization) return <main className="content-shell"><div className="form-notice error">{error || "Organization portal unavailable"}</div><a className="button button-primary" href="/partners/login">Sign in</a></main>;

  return (
    <main className="partner-dashboard">
      <section className="partner-dash-header"><div><span className="kicker">{organization.organizationType} PORTAL</span><h1>{organization.name}</h1><p>{organization.city}, {organization.district}, {organization.state}</p></div><button className="button button-secondary" onClick={signOut}><LogOut size={17}/> Sign out</button></section>
      <section className="partner-metrics"><article><Building2 size={20}/><span>Organization status</span><strong>{organization.status}</strong></article><article><ClipboardList size={20}/><span>Blood requests</span><strong>{requests.length}</strong></article></section>
      {organization.organizationType === "HOSPITAL" ? <section className="partner-request-layout"><form className="donor-form" onSubmit={createRequest}><h2>Submit blood requirement</h2><p className="partner-help">Requests are private until reviewed by Blood-Bank administration. Patient details are never included in public or donor-facing responses.</p><div className="field-grid"><label>Blood group<select name="bloodGroup" required defaultValue=""><option value="" disabled>Select group</option>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map((group)=><option key={group}>{group}</option>)}</select></label><label>Units required<input name="unitsRequired" type="number" min="1" max="50" required /></label><label>Urgency<select name="urgency" defaultValue="NORMAL"><option value="NORMAL">Normal</option><option value="URGENT">Urgent</option><option value="EMERGENCY">Emergency</option></select></label><label>Required date<input name="requiredDate" type="date" min={new Date().toISOString().slice(0,10)} required /></label><label>Hospital location<input name="location" defaultValue={organization.city} required /></label><label>Public organization contact<div className="phone-field"><span>+91</span><input name="publicContactNumber" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} required /></div></label><label className="full-field">Hospital address<textarea name="address" rows={2} required /></label><label className="full-field">Reason for request (private to authorized staff)<textarea name="reason" rows={3} required /></label><label className="full-field">Patient name (optional, private)<input name="patientNamePrivate" /></label></div>{error && <p className="form-notice error">{error}</p>}{notice && <p className="form-notice success">{notice}</p>}<button className="button button-primary submit-button">Submit for review</button></form><section className="dash-table"><h2>Your blood requirements</h2><div className="request-cards">{requests.length ? requests.map((item)=><article key={item._id}><strong>{item.bloodGroup} · {item.unitsRequired} unit(s)</strong><span>{item.urgency} · needed {item.requiredDate}</span><div className="request-card-footer"><b className="pending">{item.status}</b>{["PENDING_APPROVAL","PUBLISHED"].includes(item.status) && <button className="reject-button" onClick={()=>cancelRequest(item._id)}>Cancel request</button>}</div></article>) : <p>No requests submitted yet.</p>}</div></section></section> : <NgoWorkspace />}
    </main>
  );
}
