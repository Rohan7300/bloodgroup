"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Users, UserCheck, Clock3, Star, Search, X, Eye, Menu, Check, Ban, Trash2 } from "lucide-react";

interface Donor { _id: string; fullName: string; bloodGroup: string; city: string; state: string; status: string; mobileNumber: string; alternateNumber?: string; email: string; address: string; pincode: string; dateOfBirth: string; consent: boolean; createdAt: string }
interface Review { _id: string; name: string; rating: number; message: string }
interface Partner { _id: string; organizationType: string; name: string; registrationNumber: string; contactPerson: string; email: string; mobileNumber: string; district: string; city: string; verificationStatus: string; status: string }
interface BloodRequest { _id: string; requestType?: string; requesterNamePrivate?: string; requesterMobilePrivate?: string; hospitalName: string; bloodGroup: string; unitsRequired: number; urgency: string; district: string; requiredDate: string; status: string }
interface Campaign { _id: string; title: string; organizationName: string; organizationId: string; district: string; startDate: string; endDate: string; targetDonorCount: number; status: string }
interface VerificationRecord { _id: string; fullName: string; bloodGroup: string; city: string; state: string; createdAt: string; verificationLevel: string; verificationStatus: string }
interface Analytics { donors: { total: number; verified: number; statuses: {_id: string; count: number}[]; bloodGroups: {_id: string; count: number}[]; districts: {_id: string; count: number}[] }; requests: { statuses: {_id: string; count: number}[] }; organizations: { types: {_id: string; count: number}[]; statuses: {_id: string; count: number}[] }; campaigns: { statuses: {_id: string; count: number}[]; registrations: number }; notifications: { statuses: {_id: string; count: number}[]; deliveries: {_id: {_id: string; channel: string; status: string}; count: number}[] } }
interface AdminScope { role: string; state: string | null; districts: string[]; isMainAdmin: boolean }

const formatPhone = (phone?: string) => phone ? `+91 ${phone.replace(/^\+91\s*/, "")}` : "";

export default function DashboardPage() {
  const router = useRouter();
  const [donors, setDonors] = useState<Donor[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [error, setError] = useState("");
  const [activeView, setActiveView] = useState<"overview" | "donors" | "reviews" | "partners" | "requests" | "campaigns" | "verification" | "analytics">("overview");
  const [search, setSearch] = useState("");
  const [bloodFilter, setBloodFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [actionMessage, setActionMessage] = useState("");
  const [partners, setPartners] = useState<Partner[]>([]);
  const [bloodRequests, setBloodRequests] = useState<BloodRequest[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [verifications, setVerifications] = useState<VerificationRecord[]>([]);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [adminScope, setAdminScope] = useState<AdminScope | null>(null);

  useEffect(() => {
    fetch("/api/admin/donors", { cache: "no-store" }).then(async (response) => { if (!response.ok) throw new Error("Please sign in again"); return response.json(); }).then((data) => { setDonors(data.donors || []); setReviews(data.reviews || []); setAdminScope(data.adminScope || null); }).catch((caught) => setError(caught.message));
    fetch("/api/admin/partners", { cache: "no-store" }).then((response) => response.ok ? response.json() : null).then((data) => { if (data) setPartners(data.organizations || []); });
    fetch("/api/admin/blood-requests", { cache: "no-store" }).then((response) => response.ok ? response.json() : null).then((data) => { if (data) setBloodRequests(data.requests || []); });
    fetch("/api/admin/campaigns", { cache: "no-store" }).then((response) => response.ok ? response.json() : null).then((data) => { if (data) setCampaigns(data.campaigns || []); });
    fetch("/api/admin/verifications", { cache: "no-store" }).then((response) => response.ok ? response.json() : null).then((data) => { if (data) setVerifications(data.donors || []); });
    fetch("/api/admin/analytics", { cache: "no-store" }).then((response) => response.ok ? response.json() : null).then((data) => { if (data) setAnalytics(data); });
  }, []);

  const approved = donors.filter((donor)=>donor.status === "APPROVED").length;
  const pending = donors.filter((donor)=>donor.status === "PENDING").length;
  const stats = [["Total donors",String(donors.length),Users],["Approved",String(approved),UserCheck],["Pending",String(pending),Clock3],["Reviews",String(reviews.length),Star]] as const;
  async function updateDonorStatus(donorId: string, status: "APPROVED" | "REJECTED") {
    setActionMessage("");
    const response = await fetch("/api/admin/donors", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ donorId, status }) });
    const data = await response.json();
    if (!response.ok) { setActionMessage(data.error || "Could not update donor"); return; }
    setDonors((current) => current.map((donor) => donor._id === donorId ? { ...donor, status } : donor));
    setSelectedDonor((current) => current?._id === donorId ? { ...current, status } : current);
    setActionMessage(data.message);
  }

  async function signOut() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  async function removeDonor(donorId: string) {
    if (!window.confirm("Remove this donor from the organization? This also removes them from the public directory.")) return;
    setActionMessage("");
    const response = await fetch("/api/admin/donors", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ donorId }) });
    const data = await response.json();
    if (!response.ok) { setActionMessage(data.error || "Could not remove donor"); return; }
    setDonors((current) => current.filter((donor) => donor._id !== donorId));
    setSelectedDonor((current) => current?._id === donorId ? null : current);
    setActionMessage(data.message);
  }

  async function reviewPartner(organizationId: string, action: "APPROVE" | "REJECT" | "SUSPEND" | "REACTIVATE") {
    const response = await fetch("/api/admin/partners", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ organizationId, action }) });
    const data = await response.json();
    if (!response.ok) { setActionMessage(data.error || "Could not update organization"); return; }
    const status = action === "APPROVE" || action === "REACTIVATE" ? "ACTIVE" : action === "REJECT" ? "REJECTED" : "SUSPENDED";
    setPartners((current) => current.map((partner) => partner._id === organizationId ? { ...partner, status, verificationStatus: action === "APPROVE" ? "APPROVED" : action === "REJECT" ? "REJECTED" : partner.verificationStatus } : partner));
    setActionMessage(data.message);
  }

  async function updateBloodRequest(requestId: string, status: "PUBLISHED" | "REJECTED" | "CANCELLED" | "FULFILLED") {
    const response = await fetch("/api/admin/blood-requests", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ requestId, status }) });
    const data = await response.json();
    if (!response.ok) { setActionMessage(data.error || "Could not update request"); return; }
    setBloodRequests((current) => current.map((item) => item._id === requestId ? { ...item, status } : item));
    setActionMessage(data.message);
  }

  async function reviewCampaign(campaignId: string, status: "PUBLISHED" | "REJECTED") {
    const response = await fetch("/api/admin/campaigns", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ campaignId, status }) });
    const data = await response.json();
    if (!response.ok) { setActionMessage(data.error || "Could not review campaign"); return; }
    setCampaigns((current) => current.map((campaign) => campaign._id === campaignId ? { ...campaign, status } : campaign));
    setActionMessage(data.message);
  }

  async function updateVerification(donorId: string, action: "VERIFY" | "REJECT" | "REQUEST_INFO" | "SUSPEND" | "RESTORE") {
    const response = await fetch("/api/admin/verifications", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ donorId, action }) });
    const data = await response.json();
    if (!response.ok) { setActionMessage(data.error || "Could not update verification"); return; }
    const states = { VERIFY: ["ADMIN_VERIFIED", "ADMIN_VERIFIED"], REJECT: ["REGISTERED", "REJECTED"], REQUEST_INFO: ["REGISTERED", "INFO_REQUESTED"], SUSPEND: ["REGISTERED", "SUSPENDED"], RESTORE: ["REGISTERED", "PENDING"] } as const;
    const [verificationLevel, verificationStatus] = states[action];
    setVerifications((current) => current.map((item) => item._id === donorId ? { ...item, verificationLevel, verificationStatus } : item));
    setActionMessage(data.message);
  }

  const filteredDonors = donors.filter((donor) =>
    (!search || donor.fullName?.toLowerCase().includes(search.toLowerCase()) || donor.mobileNumber?.includes(search) || donor.email?.toLowerCase().includes(search.toLowerCase())) &&
    (!bloodFilter || donor.bloodGroup === bloodFilter) &&
    (!cityFilter || donor.city === cityFilter) &&
    (!statusFilter || donor.status === statusFilter)
  );

  return (
    <main className="dashboard">
      <aside className={`dash-nav ${mobileNavOpen ? "mobile-open" : ""}`}><button className="dash-nav-close" type="button" aria-label="Close admin navigation" onClick={()=>setMobileNavOpen(false)}><X size={20}/></button><strong>Blood-Bank</strong>{adminScope && !adminScope.isMainAdmin && <small className="scope-label">{adminScope.role.replaceAll("_", " ")} · {adminScope.state}{adminScope.districts.length ? ` · ${adminScope.districts.join(", ")}` : ""}</small>}<button className={activeView === "overview" ? "active" : ""} onClick={()=>{setActiveView("overview");setMobileNavOpen(false)}}>Overview</button><button className={activeView === "donors" ? "active" : ""} onClick={()=>{setActiveView("donors");setMobileNavOpen(false)}}>Donors</button><button className={activeView === "verification" ? "active" : ""} onClick={()=>{setActiveView("verification");setMobileNavOpen(false)}}>Verification</button><button className={activeView === "partners" ? "active" : ""} onClick={()=>{setActiveView("partners");setMobileNavOpen(false)}}>Partners</button><button className={activeView === "requests" ? "active" : ""} onClick={()=>{setActiveView("requests");setMobileNavOpen(false)}}>Blood requests</button><button className={activeView === "campaigns" ? "active" : ""} onClick={()=>{setActiveView("campaigns");setMobileNavOpen(false)}}>Campaigns</button><button className={activeView === "analytics" ? "active" : ""} onClick={()=>{setActiveView("analytics");setMobileNavOpen(false)}}>Analytics</button><a href="/admin/notifications">Notifications</a>{adminScope?.isMainAdmin && <a href="/admin/regions">Regional admins</a>}<button className={activeView === "reviews" ? "active" : ""} onClick={()=>{setActiveView("reviews");setMobileNavOpen(false)}}>Reviews</button></aside>
      {mobileNavOpen && <button className="dash-nav-backdrop" type="button" aria-label="Close admin navigation" onClick={()=>setMobileNavOpen(false)} />}
      <section className="dash-main">
        <button className="mobile-dash-menu" type="button" aria-label="Open admin navigation" onClick={()=>setMobileNavOpen(true)}><Menu size={18}/> Menu</button>
        <header><div><span className="kicker">Admin dashboard</span><h1>Donor overview</h1></div><button className="button" type="button" onClick={signOut}>Sign out</button></header>
        {error && <p className="login-error">{error}</p>}
        {actionMessage && <p className="action-message">{actionMessage}</p>}
        {activeView === "overview" && <><div className="dash-stats">{stats.map(([label,value,Icon])=><article key={label}><Icon size={20}/><span>{label}</span><strong>{value}</strong></article>)}</div>
        <div className="dash-table"><h2>Registered donors</h2><table><thead><tr><th>Name</th><th>Blood group</th><th>City</th><th>Mobile</th><th>Status</th></tr></thead><tbody>{donors.map((donor)=><tr key={donor._id}><td>{donor.fullName}</td><td>{donor.bloodGroup}</td><td>{donor.city}</td><td>{formatPhone(donor.mobileNumber)}</td><td><span className={donor.status === "APPROVED" ? "approved" : donor.status === "REJECTED" ? "rejected" : "pending"}>{donor.status}</span></td></tr>)}</tbody></table></div>
        <div className="dash-table" style={{marginTop:16}}><h2>Service reviews</h2><table><thead><tr><th>Name</th><th>Rating</th><th>Message</th></tr></thead><tbody>{reviews.map((review)=><tr key={review._id}><td>{review.name}</td><td>{review.rating}/5</td><td>{review.message}</td></tr>)}</tbody></table></div></>}
        {activeView === "donors" && <div className="dash-table donor-admin-table"><div className="donor-toolbar"><h2>All donor registrations</h2><span>{filteredDonors.length} records</span></div><div className="donor-filters"><label><Search size={16}/><input value={search} onChange={(event)=>setSearch(event.target.value)} placeholder="Name, mobile or email" /></label><select value={bloodFilter} onChange={(event)=>setBloodFilter(event.target.value)}><option value="">All blood groups</option>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map((group)=><option key={group}>{group}</option>)}</select><select value={cityFilter} onChange={(event)=>setCityFilter(event.target.value)}><option value="">All cities</option>{[...new Set(donors.map((donor)=>donor.city).filter(Boolean))].sort().map((city)=><option key={city}>{city}</option>)}</select><select value={statusFilter} onChange={(event)=>setStatusFilter(event.target.value)}><option value="">All statuses</option><option>PENDING</option><option>APPROVED</option><option>REJECTED</option></select></div><table><thead><tr><th>Name</th><th>Blood</th><th>City</th><th>Mobile</th><th>Status</th><th>Details</th></tr></thead><tbody>{filteredDonors.map((donor)=><tr key={donor._id}><td>{donor.fullName}</td><td>{donor.bloodGroup}</td><td>{donor.city}</td><td>{formatPhone(donor.mobileNumber)}</td><td><span className={donor.status === "APPROVED" ? "approved" : donor.status === "REJECTED" ? "rejected" : "pending"}>{donor.status}</span></td><td><div className="donor-actions">{donor.status === "PENDING" && <><button className="approve-button" onClick={()=>updateDonorStatus(donor._id,"APPROVED")}><Check size={15}/> Approve</button><button className="reject-button" onClick={()=>updateDonorStatus(donor._id,"REJECTED")}><Ban size={15}/> Reject</button></>}<button className="view-button" onClick={()=>setSelectedDonor(donor)}><Eye size={15}/> View</button><button className="remove-button" onClick={()=>removeDonor(donor._id)}><Trash2 size={15}/> Remove</button></div></td></tr>)}</tbody></table></div>}
        {activeView === "reviews" && <div className="dash-table"><h2>Service reviews</h2><table><thead><tr><th>Name</th><th>Rating</th><th>Message</th></tr></thead><tbody>{reviews.map((review)=><tr key={review._id}><td>{review.name}</td><td>{review.rating}/5</td><td>{review.message}</td></tr>)}</tbody></table></div>}
        {activeView === "partners" && <div className="dash-table partner-admin-table"><div className="donor-toolbar"><h2>Partner applications</h2><span>{partners.length} organizations</span></div><table><thead><tr><th>Organization</th><th>Type</th><th>Contact</th><th>Location</th><th>Verification</th><th>Actions</th></tr></thead><tbody>{partners.map((partner)=><tr key={partner._id}><td>{partner.name}<small className="table-subline">{partner.registrationNumber}</small></td><td>{partner.organizationType}</td><td>{partner.contactPerson}<small className="table-subline">{partner.email} · {formatPhone(partner.mobileNumber)}</small></td><td>{partner.city}, {partner.district}</td><td>{partner.verificationStatus} / {partner.status}</td><td><div className="donor-actions">{partner.status === "PENDING" && <><button className="approve-button" onClick={()=>reviewPartner(partner._id,"APPROVE")}><Check size={15}/> Approve</button><button className="reject-button" onClick={()=>reviewPartner(partner._id,"REJECT")}><Ban size={15}/> Reject</button></>}{partner.status === "ACTIVE" && <button className="reject-button" onClick={()=>reviewPartner(partner._id,"SUSPEND")}>Suspend</button>}{partner.status === "SUSPENDED" && <button className="approve-button" onClick={()=>reviewPartner(partner._id,"REACTIVATE")}>Reactivate</button>}</div></td></tr>)}</tbody></table></div>}
        {activeView === "requests" && <div className="dash-table"><div className="donor-toolbar"><h2>Blood requirements</h2><span>{bloodRequests.length} requests</span></div><table><thead><tr><th>Source</th><th>Requester</th><th>Hospital</th><th>Blood</th><th>Units</th><th>Urgency</th><th>District</th><th>Status</th><th>Review</th></tr></thead><tbody>{bloodRequests.map((item)=><tr key={item._id}><td>{item.requestType === "PUBLIC" ? "Public user" : "Hospital"}</td><td>{item.requesterNamePrivate || "Organization"}{item.requesterMobilePrivate && <small className="table-subline">{formatPhone(item.requesterMobilePrivate)}</small>}</td><td>{item.hospitalName}</td><td>{item.bloodGroup}</td><td>{item.unitsRequired}</td><td>{item.urgency}</td><td>{item.district}</td><td>{item.status}</td><td><div className="donor-actions">{item.status === "PENDING_APPROVAL" && <><button className="approve-button" onClick={()=>updateBloodRequest(item._id,"PUBLISHED")}><Check size={15}/> Approve & notify</button><button className="reject-button" onClick={()=>updateBloodRequest(item._id,"REJECTED")}><Ban size={15}/> Deny</button></>}{["PENDING_APPROVAL","PUBLISHED"].includes(item.status) && <button className="view-button" onClick={()=>updateBloodRequest(item._id,"CANCELLED")}>Cancel</button>}{item.status === "PUBLISHED" && <button className="view-button" onClick={()=>updateBloodRequest(item._id,"FULFILLED")}>Mark fulfilled</button>}</div></td></tr>)}</tbody></table></div>}
        {activeView === "campaigns" && <div className="dash-table"><div className="donor-toolbar"><h2>NGO campaign review</h2><span>{campaigns.length} campaigns</span></div><table><thead><tr><th>Campaign</th><th>Organizer</th><th>District</th><th>Dates</th><th>Target</th><th>Status</th><th>Review</th></tr></thead><tbody>{campaigns.map((campaign)=><tr key={campaign._id}><td>{campaign.title}</td><td>{campaign.organizationName}</td><td>{campaign.district}</td><td>{campaign.startDate} – {campaign.endDate}</td><td>{campaign.targetDonorCount}</td><td>{campaign.status}</td><td>{campaign.status === "PENDING_APPROVAL" && <div className="donor-actions"><button className="approve-button" onClick={()=>reviewCampaign(campaign._id,"PUBLISHED")}><Check size={15}/> Publish</button><button className="reject-button" onClick={()=>reviewCampaign(campaign._id,"REJECTED")}><Ban size={15}/> Reject</button></div>}</td></tr>)}</tbody></table></div>}
        {activeView === "verification" && <div className="dash-table"><div className="donor-toolbar"><h2>Donor verification review</h2><span>{verifications.length} donors</span></div><p className="verification-notice">Verification is administrative identity/data review only. It is not medical eligibility and does not guarantee availability.</p><table><thead><tr><th>Donor</th><th>Blood</th><th>Location</th><th>Registered</th><th>Level</th><th>Status</th><th>Action</th></tr></thead><tbody>{verifications.map((item)=><tr key={item._id}><td>{item.fullName}</td><td>{item.bloodGroup}</td><td>{item.city}, {item.state}</td><td>{String(item.createdAt).slice(0,10)}</td><td>{item.verificationLevel}</td><td>{item.verificationStatus}</td><td><div className="donor-actions">{item.verificationStatus === "PENDING" || item.verificationStatus === "INFO_REQUESTED" ? <><button className="approve-button" onClick={()=>updateVerification(item._id,"VERIFY")}><Check size={15}/> Verify</button><button className="reject-button" onClick={()=>updateVerification(item._id,"REJECT")}>Reject</button><button className="view-button" onClick={()=>updateVerification(item._id,"REQUEST_INFO")}>Request info</button></> : item.verificationStatus === "ADMIN_VERIFIED" ? <button className="reject-button" onClick={()=>updateVerification(item._id,"SUSPEND")}>Suspend</button> : <button className="view-button" onClick={()=>updateVerification(item._id,"RESTORE")}>Restore</button>}</div></td></tr>)}</tbody></table></div>}
        {activeView === "analytics" && analytics && <div className="analytics-view"><div className="dash-stats"><article><Users size={20}/><span>Total donors</span><strong>{analytics.donors.total}</strong></article><article><UserCheck size={20}/><span>Admin verified</span><strong>{analytics.donors.verified}</strong></article><article><Clock3 size={20}/><span>Blood requests</span><strong>{analytics.requests.statuses.reduce((sum,item)=>sum+item.count,0)}</strong></article><article><Star size={20}/><span>Campaign participants</span><strong>{analytics.campaigns.registrations}</strong></article></div><div className="analytics-grid"><section className="dash-table"><h2>Donors by blood group</h2>{analytics.donors.bloodGroups.map((item)=><p className="analytics-row" key={item._id}><span>{item._id}</span><strong>{item.count}</strong></p>)}</section><section className="dash-table"><h2>Donors by district/city</h2>{analytics.donors.districts.map((item)=><p className="analytics-row" key={item._id}><span>{item._id || "Not specified"}</span><strong>{item.count}</strong></p>)}</section><section className="dash-table"><h2>Organization status</h2>{analytics.organizations.statuses.map((item)=><p className="analytics-row" key={item._id}><span>{item._id}</span><strong>{item.count}</strong></p>)}</section><section className="dash-table"><h2>Blood requests</h2>{analytics.requests.statuses.map((item)=><p className="analytics-row" key={item._id}><span>{item._id}</span><strong>{item.count}</strong></p>)}</section></div></div>}
        {selectedDonor && <div className="detail-backdrop" role="dialog" aria-modal="true"><div className="donor-detail"><button className="detail-close" onClick={()=>setSelectedDonor(null)} aria-label="Close"><X size={18}/></button><span className="kicker">Authorized donor record</span><h2>{selectedDonor.fullName}</h2><div className="detail-grid"><p><strong>Blood group</strong><span>{selectedDonor.bloodGroup}</span></p><p><strong>Mobile</strong><span>{formatPhone(selectedDonor.mobileNumber)}</span></p><p><strong>Alternate mobile</strong><span>{selectedDonor.alternateNumber ? formatPhone(selectedDonor.alternateNumber) : "Not provided"}</span></p><p><strong>Email</strong><span>{selectedDonor.email}</span></p><p><strong>Date of birth</strong><span>{selectedDonor.dateOfBirth || "Not provided"}</span></p><p><strong>City</strong><span>{selectedDonor.city}</span></p><p><strong>State</strong><span>{selectedDonor.state}</span></p><p><strong>Pincode</strong><span>{selectedDonor.pincode}</span></p><p className="detail-address"><strong>Full address</strong><span>{selectedDonor.address}</span></p><p><strong>Status</strong><span>{selectedDonor.status}</span></p><p><strong>Consent</strong><span>{selectedDonor.consent ? "Given" : "Not given"}</span></p></div><div className="detail-actions donor-detail-remove"><button className="remove-button" type="button" onClick={()=>removeDonor(selectedDonor._id)}><Trash2 size={16}/> Remove donor</button></div>{selectedDonor.status === "PENDING" && <div className="detail-actions"><button className="approve-button" onClick={()=>updateDonorStatus(selectedDonor._id,"APPROVED")}><Check size={16}/> Approve donor</button><button className="reject-button" onClick={()=>updateDonorStatus(selectedDonor._id,"REJECTED")}><Ban size={16}/> Reject donor</button></div>}</div></div>}
      </section>
    </main>
  );
}
