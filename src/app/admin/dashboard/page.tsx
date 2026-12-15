"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Users, UserCheck, Clock3, Star, Search, X, Eye, Menu, Check, Ban, Trash2 } from "lucide-react";

interface Donor { _id: string; fullName: string; bloodGroup: string; city: string; state: string; status: string; mobileNumber: string; alternateNumber?: string; email: string; address: string; pincode: string; dateOfBirth: string; consent: boolean; createdAt: string }
interface Review { _id: string; name: string; rating: number; message: string }

const formatPhone = (phone?: string) => phone ? `+91 ${phone.replace(/^\+91\s*/, "")}` : "";

export default function DashboardPage() {
  const router = useRouter();
  const [donors, setDonors] = useState<Donor[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [error, setError] = useState("");
  const [activeView, setActiveView] = useState<"overview" | "donors" | "reviews">("overview");
  const [search, setSearch] = useState("");
  const [bloodFilter, setBloodFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [actionMessage, setActionMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/donors", { cache: "no-store" }).then(async (response) => { if (!response.ok) throw new Error("Please sign in again"); return response.json(); }).then((data) => { setDonors(data.donors || []); setReviews(data.reviews || []); }).catch((caught) => setError(caught.message));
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

  const filteredDonors = donors.filter((donor) =>
    (!search || donor.fullName?.toLowerCase().includes(search.toLowerCase()) || donor.mobileNumber?.includes(search) || donor.email?.toLowerCase().includes(search.toLowerCase())) &&
    (!bloodFilter || donor.bloodGroup === bloodFilter) &&
    (!cityFilter || donor.city === cityFilter) &&
    (!statusFilter || donor.status === statusFilter)
  );

  return (
    <main className="dashboard">
      <aside className={`dash-nav ${mobileNavOpen ? "mobile-open" : ""}`}><button className="dash-nav-close" type="button" aria-label="Close admin navigation" onClick={()=>setMobileNavOpen(false)}><X size={20}/></button><strong>Blood-Bank</strong><button className={activeView === "overview" ? "active" : ""} onClick={()=>{setActiveView("overview");setMobileNavOpen(false)}}>Overview</button><button className={activeView === "donors" ? "active" : ""} onClick={()=>{setActiveView("donors");setMobileNavOpen(false)}}>Donors</button><button className={activeView === "reviews" ? "active" : ""} onClick={()=>{setActiveView("reviews");setMobileNavOpen(false)}}>Reviews</button></aside>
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
        {selectedDonor && <div className="detail-backdrop" role="dialog" aria-modal="true"><div className="donor-detail"><button className="detail-close" onClick={()=>setSelectedDonor(null)} aria-label="Close"><X size={18}/></button><span className="kicker">Authorized donor record</span><h2>{selectedDonor.fullName}</h2><div className="detail-grid"><p><strong>Blood group</strong><span>{selectedDonor.bloodGroup}</span></p><p><strong>Mobile</strong><span>{formatPhone(selectedDonor.mobileNumber)}</span></p><p><strong>Alternate mobile</strong><span>{selectedDonor.alternateNumber ? formatPhone(selectedDonor.alternateNumber) : "Not provided"}</span></p><p><strong>Email</strong><span>{selectedDonor.email}</span></p><p><strong>Date of birth</strong><span>{selectedDonor.dateOfBirth || "Not provided"}</span></p><p><strong>City</strong><span>{selectedDonor.city}</span></p><p><strong>State</strong><span>{selectedDonor.state}</span></p><p><strong>Pincode</strong><span>{selectedDonor.pincode}</span></p><p className="detail-address"><strong>Full address</strong><span>{selectedDonor.address}</span></p><p><strong>Status</strong><span>{selectedDonor.status}</span></p><p><strong>Consent</strong><span>{selectedDonor.consent ? "Given" : "Not given"}</span></p></div><div className="detail-actions donor-detail-remove"><button className="remove-button" type="button" onClick={()=>removeDonor(selectedDonor._id)}><Trash2 size={16}/> Remove donor</button></div>{selectedDonor.status === "PENDING" && <div className="detail-actions"><button className="approve-button" onClick={()=>updateDonorStatus(selectedDonor._id,"APPROVED")}><Check size={16}/> Approve donor</button><button className="reject-button" onClick={()=>updateDonorStatus(selectedDonor._id,"REJECTED")}><Ban size={16}/> Reject donor</button></div>}</div></div>}
      </section>
    </main>
  );
}
