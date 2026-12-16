"use client";

import { useEffect, useState } from "react";
import { BellRing, Eye, Megaphone, Send } from "lucide-react";

interface Notice { _id: string; title: string; category: string; description: string; targetType: string; district?: string; bloodGroup?: string; channels: string[]; status: string; publishedAt?: string }
interface Scope { isMainAdmin: boolean; districts: string[] }
const districts = ["Almora","Bageshwar","Chamoli","Champawat","Dehradun","Haridwar","Nainital","Pauri Garhwal","Pithoragarh","Rudraprayag","Tehri Garhwal","Udham Singh Nagar","Uttarkashi"];

export default function AdminNotificationsPage() {
  const [items, setItems] = useState<Notice[]>([]);
  const [jobs, setJobs] = useState<{_id: string; count: number}[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState(false);
  const [previewData, setPreviewData] = useState({ title: "", description: "" });
  const [targetType, setTargetType] = useState("PUBLIC");
  const [minimumExpiryDate, setMinimumExpiryDate] = useState("");
  const [scope, setScope] = useState<Scope | null>(null);

  async function load() {
    const response = await fetch("/api/admin/notifications", { cache: "no-store" });
    if (!response.ok) throw new Error("Sign in as an administrator to manage notifications");
    const data = await response.json(); setItems(data.notifications || []); setJobs(data.deliveryQueue || []); setScope(data.adminScope || null); if (data.adminScope && !data.adminScope.isMainAdmin) setTargetType("DISTRICT");
  }
  useEffect(() => { const timer = setTimeout(() => { setMinimumExpiryDate(new Date().toISOString().slice(0, 10)); load().catch((caught)=>setError(caught.message)); }, 0); return () => clearTimeout(timer); }, []);

  async function createDraft(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setMessage("");
    const form = event.currentTarget;
    const values: Record<string, FormDataEntryValue | string[]> = Object.fromEntries(new FormData(form).entries());
    values.channels = ["IN_APP","EMAIL","SMS"].filter((channel)=>form.querySelector<HTMLInputElement>(`input[name="channel-${channel}"]`)?.checked);
    const response = await fetch("/api/admin/notifications", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    const data = await response.json();
    if (!response.ok) { setError(data.error || "Could not save draft"); return; }
    setMessage(data.message); form.reset(); setTargetType("PUBLIC"); await load();
  }

  async function changeStatus(notificationId: string, action: "PUBLISH" | "CANCEL") {
    const response = await fetch("/api/admin/notifications", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ notificationId, action }) });
    const data = await response.json();
    if (!response.ok) { setError(data.error || "Could not update notification"); return; }
    setMessage(`${data.message}. ${data.queuedRecipients || 0} opted-in recipients queued.`); await load();
  }

  return (
    <main className="inner-page">
      <section className="page-banner"><div><span className="kicker">Admin communications</span><h1>Notification center</h1><p>Draft and publish public announcements or queue opted-in targeted updates. SMS/email remain disabled until configured.</p></div></section>
      <section className="content-shell notification-admin-layout">
        <section className="notification-summary"><article><BellRing size={20}/><span>Notification records</span><strong>{items.length}</strong></article>{jobs.map((job)=><article key={job._id}><Send size={20}/><span>{job._id} jobs</span><strong>{job.count}</strong></article>)}</section>
        <form className="donor-form notification-form" onSubmit={createDraft}>
          <div className="partner-form-heading"><Megaphone size={22}/><div><h2>Create notification draft</h2><p>Preview before saving. Publishing is recorded for audit.</p></div></div>
          <div className="field-grid">
            <label className="full-field">Title<input name="title" required minLength={3} maxLength={140}/></label>
            <label>Category<select name="category" required defaultValue="AWARENESS"><option value="BLOOD_DONATION_CAMP">Blood donation camp</option><option value="AWARENESS">Awareness</option><option value="PLATFORM_ANNOUNCEMENT">Platform announcement</option><option value="IMPORTANT_UPDATE">Important update</option><option value="PARTNER_UPDATE">Partner update</option></select></label>
            <label>Audience<select name="targetType" value={targetType} onChange={(event)=>setTargetType(event.target.value)}><option value="PUBLIC" disabled={Boolean(scope && !scope.isMainAdmin)}>Public announcement</option><option value="DISTRICT">Opted-in donors by district</option><option value="BLOOD_GROUP" disabled={Boolean(scope && !scope.isMainAdmin)}>Opted-in donors by blood group</option></select></label>
            {targetType === "DISTRICT" && <label>District<select name="district" required defaultValue=""><option value="" disabled>Select district</option>{(scope && !scope.isMainAdmin ? scope.districts : districts).map((district)=><option key={district}>{district}</option>)}</select></label>}
            {targetType === "BLOOD_GROUP" && <label>Blood group<select name="bloodGroup" required defaultValue=""><option value="" disabled>Select blood group</option>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map((group)=><option key={group}>{group}</option>)}</select></label>}
            <label>Expiry date (optional)<input name="expiresAt" type="date" min={minimumExpiryDate}/></label>
            <label className="full-field">Description<textarea name="description" rows={5} required minLength={10} maxLength={1500}/></label>
          </div>
          <fieldset className="notification-consent"><legend>Delivery channels</legend><div className="preference-grid"><label><input name="channel-IN_APP" type="checkbox" defaultChecked/> In-app queue</label><label><input name="channel-EMAIL" type="checkbox"/> Email queue</label><label><input name="channel-SMS" type="checkbox"/> SMS queue</label></div><p>External delivery is not sent while notifications are disabled. Recipient opt-ins are required for targeted jobs.</p></fieldset>
          {error && <p className="form-notice error">{error}</p>}{message && <p className="form-notice success">{message}</p>}
          {preview && <div className="notification-preview"><strong>Preview</strong><h3>{previewData.title || "Notification title"}</h3><p>{previewData.description || "Your announcement preview will appear here."}</p></div>}
          <div className="notification-form-actions"><button className="button button-secondary" type="button" onClick={(event)=>{const form=event.currentTarget.form;setPreviewData({title:form?.querySelector<HTMLInputElement>('input[name="title"]')?.value||"",description:form?.querySelector<HTMLTextAreaElement>('textarea[name="description"]')?.value||""});setPreview(!preview)}}><Eye size={16}/> {preview ? "Hide preview" : "Preview"}</button><button className="button button-primary" type="submit">Save draft</button></div>
        </form>
        <section className="dash-table"><div className="donor-toolbar"><h2>Notification history</h2><span>{items.length} records</span></div><table><thead><tr><th>Title</th><th>Category</th><th>Audience</th><th>Status</th><th>Actions</th></tr></thead><tbody>{items.map((item)=><tr key={item._id}><td>{item.title}</td><td>{item.category}</td><td>{item.targetType}{item.district ? ` · ${item.district}` : ""}{item.bloodGroup ? ` · ${item.bloodGroup}` : ""}</td><td>{item.status}</td><td><div className="donor-actions">{item.status === "DRAFT" && <button className="approve-button" onClick={()=>changeStatus(item._id,"PUBLISH")}><Send size={14}/> Publish</button>}{item.status === "PUBLISHED" && <button className="reject-button" onClick={()=>changeStatus(item._id,"CANCEL")}>Cancel</button>}</div></td></tr>)}</tbody></table></section>
      </section>
    </main>
  );
}
