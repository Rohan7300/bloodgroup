"use client";

import { useState } from "react";
import { CheckCircle2, LoaderCircle, LockKeyhole } from "lucide-react";
import { bloodGroups } from "@/lib/validation";
import DonorContractModal from "@/components/DonorContractModal";

const uttarakhandCities = ["Dehradun","Haridwar","Rishikesh","Haldwani","Nainital","Roorkee","Udham Singh Nagar","Almora","Pauri","Pithoragarh","Chamoli","Tehri","Bageshwar","Champawat","Uttarkashi"];

export default function RegisterPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [contractOpen, setContractOpen] = useState(true);
  const [declarationAccepted, setDeclarationAccepted] = useState(false);
  const [declarationWarning, setDeclarationWarning] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setFieldErrors({});
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const body: Record<string, unknown> = Object.fromEntries(form.entries());
    body.mobileNumber = String(body.mobileNumber || "").replace(/[^0-9]/g, "").replace(/^91/, "");
    if (body.alternateNumber) body.alternateNumber = String(body.alternateNumber).replace(/[^0-9]/g, "").replace(/^91/, "");
    body.consent = form.has("consent");
    body.declarationAccepted = declarationAccepted;
    body.notificationPreferences = {
      inApp: form.has("prefInApp"),
      emergencyAlerts: form.has("prefEmergency"),
      campaignAlerts: form.has("prefCampaigns"),
      announcements: form.has("prefAnnouncements"),
      email: form.has("prefEmail"),
      sms: form.has("prefSms"),
    };
    body.notificationPreferences = {
      inApp: form.has("prefInApp"),
      emergencyAlerts: form.has("prefEmergency"),
      campaignAlerts: form.has("prefCampaigns"),
      announcements: form.has("prefAnnouncements"),
      email: form.has("prefEmail"),
      sms: form.has("prefSms"),
    };

    try {
      const response = await fetch("/api/donors/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await response.json();
      if (!response.ok) {
        setFieldErrors(data.fields || {});
        throw new Error(data.error || "Registration failed");
      }
      setStatus("success");
      setMessage(data.message);
      formElement.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Registration failed");
    }
  }

  return (
    <main className="inner-page">
      <section className="page-banner"><div><span className="kicker">Donor registration</span><h1>Become someone&apos;s hope</h1><p>Share only the details needed to review your registration.</p></div></section>
      <section className="form-layout">
        <aside className="form-aside"><LockKeyhole size={24}/><h2>Your privacy matters</h2><p>Contact details and address are protected and are never included in public donor results.</p></aside>
        <form className="donor-form" onSubmit={submit}>
          {status === "success" ? (
            <section className="registration-confirmation" role="status">
              <CheckCircle2 size={42} />
              <span className="kicker">Registration received</span>
              <h2>Thank you for joining our organization.</h2>
              <p>Your donor registration has been received. An administrator will review and approve your request.</p>
              <h3>हमारे संगठन से जुड़ने के लिए धन्यवाद।</h3>
              <p>आपका डोनर पंजीकरण प्राप्त हो गया है। एडमिन आपके अनुरोध की समीक्षा करके उसे स्वीकृत करेगा।</p>
            </section>
          ) : !declarationAccepted ? (
            <div className="declaration-required" role="alert">
              <strong>Please agree to the voluntary donor terms before filling out this form.</strong>
              <p>डोनर फॉर्म भरने से पहले कृपया स्वैच्छिक डोनर नियमों से सहमत हों।</p>
              {declarationWarning && <p className="declaration-warning">The form remains locked until you accept.<br/>आपकी स्वीकृति तक फॉर्म बंद रहेगा।</p>}
              <button className="button button-primary" type="button" onClick={()=>setContractOpen(true)}>Read &amp; accept terms / शर्तें पढ़ें और स्वीकार करें</button>
            </div>
          ) : <>
          <div className="field-grid">
            <label>Full name<input name="fullName" required placeholder="Rahul Sharma" /></label>
            <label>Blood group<select name="bloodGroup" required defaultValue=""><option value="" disabled>Select group</option>{bloodGroups.map((group)=><option key={group}>{group}</option>)}</select></label>
            <label>Mobile number<div className="phone-field"><span>+91</span><input name="mobileNumber" required inputMode="numeric" pattern="[0-9]{10}" maxLength={10} placeholder="9876543210" /></div></label>
            <label>Alternate number<div className="phone-field"><span>+91</span><input name="alternateNumber" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} placeholder="Optional" /></div></label>
            <label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label>
            <label>Date of birth<input name="dateOfBirth" type="date" required max="2026-12-14" min="1926-01-01" /></label>
            <label>City<select name="city" required defaultValue=""><option value="" disabled>Select city</option>{uttarakhandCities.map((city)=><option key={city}>{city}</option>)}</select></label>
            <label>State<select name="state" required defaultValue="Uttarakhand"><option>Uttarakhand</option></select></label>
            <label>Pincode<input name="pincode" required inputMode="numeric" placeholder="400001" /></label>
            <label className="full-field">Address<textarea name="address" required rows={3} placeholder="Full residential address" /></label>
          </div>
          <label className="consent"><input name="consent" type="checkbox" required /><span>I consent to storing this information for donor registration and review.</span></label>
          <fieldset className="notification-consent"><legend>Optional notification preferences</legend><p>You can choose which updates you receive. SMS and email delivery are not active until the provider is configured.</p><div className="preference-grid"><label><input name="prefInApp" type="checkbox"/> In-app notifications</label><label><input name="prefEmergency" type="checkbox"/> Emergency requests</label><label><input name="prefCampaigns" type="checkbox"/> Donation camps</label><label><input name="prefAnnouncements" type="checkbox"/> Awareness and announcements</label><label><input name="prefEmail" type="checkbox"/> Email messages</label><label><input name="prefSms" type="checkbox"/> SMS messages</label></div></fieldset>
          <fieldset className="notification-consent"><legend>Optional notification preferences</legend><p>You can change these preferences later. Email and SMS are not sent until delivery is configured.</p><div className="preference-grid"><label><input name="prefInApp" type="checkbox"/> In-app updates</label><label><input name="prefEmergency" type="checkbox"/> Emergency requests</label><label><input name="prefCampaigns" type="checkbox"/> Donation camps</label><label><input name="prefAnnouncements" type="checkbox"/> Awareness and announcements</label><label><input name="prefEmail" type="checkbox"/> Email updates</label><label><input name="prefSms" type="checkbox"/> SMS updates</label></div></fieldset>
          <div className="declaration-status"><button className="text-button" type="button" onClick={()=>setContractOpen(true)}>Review voluntary donor declaration / घोषणा फिर से पढ़ें</button><span>Accepted</span></div>
          {Object.entries(fieldErrors).length > 0 && <div className="field-error-summary"><strong>Please fix these fields:</strong><ul>{Object.entries(fieldErrors).map(([field, errors]) => <li key={field}>{field}: {errors.join(" ")}</li>)}</ul></div>}
          {status === "error" && <div className="form-notice error">{message}</div>}
          <button className="button button-primary submit-button" disabled={status === "loading"}>{status === "loading" ? <><LoaderCircle className="spin" size={18}/>Submitting</> : "Submit Registration"}</button>
          </>}
        </form>
        <DonorContractModal
          open={contractOpen}
          onClose={()=>{setContractOpen(false);setDeclarationWarning(true)}}
          onAccept={()=>{setDeclarationAccepted(true);setDeclarationWarning(false);setContractOpen(false)}}
        />
      </section>
    </main>
  );
}
