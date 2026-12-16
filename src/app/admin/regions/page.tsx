"use client";

import { useEffect, useState } from "react";
import { UserCog } from "lucide-react";

interface RegionalAdmin { _id: string; username: string; name: string; role: string; assignedState: string; assignedDistricts: string[]; status: string }
const districts = ["Almora","Bageshwar","Chamoli","Champawat","Dehradun","Haridwar","Nainital","Pauri Garhwal","Pithoragarh","Rudraprayag","Tehri Garhwal","Udham Singh Nagar","Uttarkashi"];

export default function RegionalAdminsPage() {
  const [admins, setAdmins] = useState<RegionalAdmin[]>([]);
  const [role, setRole] = useState("district_admin");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function load() {
    const response = await fetch("/api/admin/regions", { cache: "no-store" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Main admin access required");
    setAdmins(data.regions || []);
  }
  useEffect(() => { const timer = setTimeout(() => { load().catch((caught)=>setError(caught.message)); }, 0); return () => clearTimeout(timer); }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setMessage("");
    const form = event.currentTarget;
    const values: Record<string, FormDataEntryValue | string[]> = Object.fromEntries(new FormData(form).entries());
    values.role = role;
    values.assignedState = "Uttarakhand";
    values.assignedDistricts = role === "district_admin" ? Array.from(form.querySelectorAll<HTMLInputElement>('input[name="districts"]:checked')).map((item)=>item.value) : [];
    const response = await fetch("/api/admin/regions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    const data = await response.json();
    if (!response.ok) { setError(data.error || "Could not create regional admin"); return; }
    setMessage(data.message); form.reset(); await load();
  }

  async function setStatus(admin: RegionalAdmin) {
    const status = admin.status === "SUSPENDED" ? "ACTIVE" : "SUSPENDED";
    const response = await fetch("/api/admin/regions", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ adminId: admin._id, status }) });
    const data = await response.json();
    if (!response.ok) { setError(data.error || "Could not update regional admin"); return; }
    setMessage(data.message); await load();
  }

  return (
    <main className="inner-page">
      <section className="page-banner"><div><span className="kicker">Main administrator controls</span><h1>Regional administrators</h1><p>Assign explicit Uttarakhand state or district scope. Server APIs enforce these assignments.</p></div></section>
      <section className="content-shell region-admin-layout">
        <form className="donor-form" onSubmit={submit}><div className="partner-form-heading"><UserCog size={23}/><div><h2>Create regional admin</h2><p>Temporary credentials should be sent securely outside this page.</p></div></div><div className="field-grid"><label>Name<input name="name" required minLength={2}/></label><label>Username<input name="username" required minLength={3}/></label><label>Password<input name="password" type="password" required minLength={12}/></label><label>Role<select value={role} onChange={(event)=>setRole(event.target.value)}><option value="district_admin">District admin</option><option value="state_admin">State admin</option></select></label><label>State<input value="Uttarakhand" readOnly/></label>{role === "district_admin" && <fieldset className="district-checks full-field"><legend>Assigned districts</legend>{districts.map((district)=><label key={district}><input type="checkbox" name="districts" value={district}/>{district}</label>)}</fieldset>}</div>{error && <p className="form-notice error">{error}</p>}{message && <p className="form-notice success">{message}</p>}<button className="button button-primary submit-button">Create account</button></form>
        <section className="dash-table"><div className="donor-toolbar"><h2>Regional accounts</h2><span>{admins.length} admins</span></div>{error && !admins.length && <p>{error}</p>}<table><thead><tr><th>Admin</th><th>Role</th><th>Scope</th><th>Status</th><th>Action</th></tr></thead><tbody>{admins.map((admin)=><tr key={admin._id}><td>{admin.name}<small className="table-subline">{admin.username}</small></td><td>{admin.role}</td><td>{admin.assignedState}{admin.assignedDistricts?.length ? ` · ${admin.assignedDistricts.join(", ")}` : " · all districts"}</td><td>{admin.status}</td><td><button className={admin.status === "SUSPENDED" ? "approve-button" : "reject-button"} onClick={()=>setStatus(admin)}>{admin.status === "SUSPENDED" ? "Reactivate" : "Suspend"}</button></td></tr>)}</tbody></table></section>
      </section>
    </main>
  );
}
