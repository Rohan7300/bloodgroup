"use client";

import Link from "next/link";
import { useState } from "react";
import { Building2, LoaderCircle } from "lucide-react";

const districts = ["Almora","Bageshwar","Chamoli","Champawat","Dehradun","Haridwar","Nainital","Pauri Garhwal","Pithoragarh","Rudraprayag","Tehri Garhwal","Udham Singh Nagar","Uttarkashi"];

export default function PartnerRegisterPage() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setMessage(""); setLoading(true);
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    values.mobileNumber = String(values.mobileNumber || "").replace(/\D/g, "").replace(/^91/, "");
    try {
      const response = await fetch("/api/organizations/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Application could not be submitted");
      setMessage(data.message); form.reset();
    } catch (caught) { setError(caught instanceof Error ? caught.message : "Application could not be submitted"); }
    finally { setLoading(false); }
  }

  return (
    <main className="inner-page">
      <section className="page-banner"><div><span className="kicker">Institutional partnership</span><h1>Apply to join Blood-Bank</h1><p>Hospital and NGO applications are reviewed before portal access is activated.</p></div></section>
      <section className="content-shell partner-content">
        <form className="donor-form partner-form" onSubmit={submit}>
          <div className="partner-form-heading"><Building2 size={24}/><div><h2>Organization application</h2><p>All fields are required unless marked optional.</p></div></div>
          <div className="field-grid">
            <label>Organization type<select name="organizationType" required defaultValue=""><option value="" disabled>Select type</option><option value="HOSPITAL">Hospital</option><option value="NGO">NGO</option></select></label>
            <label>Organization name<input name="name" required maxLength={140} /></label>
            <label>Registration number<input name="registrationNumber" required maxLength={80} /></label>
            <label>Contact person<input name="contactPerson" required maxLength={100} /></label>
            <label>Email<input name="email" type="email" required /></label>
            <label>Mobile<div className="phone-field"><span>+91</span><input name="mobileNumber" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} required /></div></label>
            <label>State<input name="state" value="Uttarakhand" readOnly /></label>
            <label>District<select name="district" required defaultValue=""><option value="" disabled>Select district</option>{districts.map((district)=><option key={district}>{district}</option>)}</select></label>
            <label>City<input name="city" required /></label>
            <label>Website (optional)<input name="website" type="url" placeholder="https://" /></label>
            <label className="full-field">Full address<textarea name="address" rows={3} required /></label>
            <label className="full-field">Portal password<input name="password" type="password" minLength={10} required autoComplete="new-password" /></label>
          </div>
          {error && <p className="form-notice error">{error}</p>}
          {message && <p className="form-notice success">{message}</p>}
          <button className="button button-primary submit-button" disabled={loading}>{loading ? <><LoaderCircle className="spin" size={17}/>Submitting</> : "Submit for approval"}</button>
          <p className="partner-login-prompt">Already approved? <Link href="/partners/login">Sign in to your organization portal</Link></p>
        </form>
      </section>
    </main>
  );
}
