"use client";

import { useState } from "react";
import { CheckCircle2, LoaderCircle, HeartPulse } from "lucide-react";
import { bloodGroups } from "@/lib/validation";

const districts = ["Almora","Bageshwar","Chamoli","Champawat","Dehradun","Haridwar","Nainital","Pauri Garhwal","Pithoragarh","Rudraprayag","Tehri Garhwal","Udham Singh Nagar","Uttarkashi"];

export default function NeedBloodPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fields, setFields] = useState<Record<string, string[]>>({});

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError(""); setFields({});
    const form = event.currentTarget;
    const values: Record<string, unknown> = Object.fromEntries(new FormData(form).entries());
    values.requesterMobile = String(values.requesterMobile || "").replace(/\D/g, "").replace(/^91/, "");
    values.contactShareConsent = form.querySelector<HTMLInputElement>('[name="contactShareConsent"]')?.checked === true;
    values.privacyConsent = form.querySelector<HTMLInputElement>('[name="privacyConsent"]')?.checked === true;
    try {
      const response = await fetch("/api/blood-requests", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await response.json();
      if (!response.ok) { setFields(data.fields || {}); throw new Error(data.error || "Could not submit request"); }
      setSubmitted(true); form.reset();
    } catch (caught) { setError(caught instanceof Error ? caught.message : "Could not submit request"); }
    finally { setLoading(false); }
  }

  return (
    <main className="inner-page">
      <section className="page-banner"><div><span className="kicker">Blood coordination request</span><h1>Need blood?</h1><p>Send a request to the Blood-Bank admin team. Requests are reviewed before a privacy-safe alert is published.</p></div></section>
      <section className="content-shell need-blood-shell">
        {submitted ? <section className="registration-confirmation" role="status"><CheckCircle2 size={42}/><span className="kicker">Request received</span><h2>Your blood request was sent for admin review.</h2><p>The admin will review the details. If approved, a limited alert will be shared with relevant, opted-in donors and in the public notifications feed. This is not a guarantee of blood availability.</p><h3>आपका रक्त अनुरोध एडमिन को समीक्षा के लिए भेज दिया गया है।</h3><p>स्वीकृति के बाद आवश्यक जानकारी संबंधित सहमति देने वाले डोनर्स के साथ साझा की जाएगी। इससे रक्त उपलब्धता की गारंटी नहीं मिलती।</p></section> : <form className="donor-form need-blood-form" onSubmit={submit}>
          <div className="partner-form-heading"><HeartPulse size={24}/><div><h2>Blood requirement details</h2><p>Patient name, full address, and reason remain private to authorized admins.</p></div></div>
          <div className="field-grid">
            <label>Your name<input name="requesterName" required maxLength={100}/></label>
            <label>Your mobile<div className="phone-field"><span>+91</span><input name="requesterMobile" required inputMode="numeric" pattern="[0-9]{10}" maxLength={10}/></div></label>
            <label>Hospital name<input name="hospitalName" required maxLength={140}/></label>
            <label>Hospital/care location<input name="location" required maxLength={100} placeholder="Dehradun"/></label>
            <label>District<select name="district" required defaultValue=""><option value="" disabled>Select district</option>{districts.map((district)=><option key={district}>{district}</option>)}</select></label>
            <label>Blood group required<select name="bloodGroup" required defaultValue=""><option value="" disabled>Select group</option>{bloodGroups.map((group)=><option key={group}>{group}</option>)}</select></label>
            <label>Units required<input name="unitsRequired" type="number" min="1" max="50" required/></label>
            <label>Urgency<select name="urgency" defaultValue="URGENT"><option value="NORMAL">Normal</option><option value="URGENT">Urgent</option><option value="EMERGENCY">Emergency</option></select></label>
            <label>Required date<input name="requiredDate" type="date" required/></label>
            <label>Patient name (optional/private)<input name="patientNamePrivate" maxLength={100}/></label>
            <label className="full-field">Hospital/full address (private)<textarea name="addressPrivate" rows={3} required maxLength={300}/></label>
            <label className="full-field">Reason for requirement (private)<textarea name="reasonPrivate" rows={3} required maxLength={300}/></label>
          </div>
          <div className="request-consents"><label><input name="privacyConsent" type="checkbox" required/><span>I consent to Blood-Bank admins using these details to review and coordinate this request.</span></label><label><input name="contactShareConsent" type="checkbox" required/><span>I consent to sharing my mobile as the request coordinator contact if the request is approved.</span></label></div>
          {Object.keys(fields).length > 0 && <div className="field-error-summary"><strong>Please correct:</strong><ul>{Object.entries(fields).map(([field, messages])=><li key={field}>{field}: {messages.join(" ")}</li>)}</ul></div>}
          {error && <p className="form-notice error">{error}</p>}
          <button className="button button-primary submit-button" disabled={loading}>{loading ? <><LoaderCircle className="spin" size={17}/>Submitting</> : "Submit request for review"}</button>
          <p className="request-safety-note">A blood group match does not establish transfusion compatibility. A licensed blood center or hospital must confirm clinical eligibility and availability.</p>
        </form>}
      </section>
    </main>
  );
}
