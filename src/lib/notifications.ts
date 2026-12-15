interface NotificationPayload {
  name: string;
  mobileNumber: string;
  email: string;
  type: "registration" | "approved";
}

async function sendSms(phone: string, message: string) {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_FROM_NUMBER;
  if (!accountSid || !authToken || !from) return { channel: "sms", sent: false, reason: "Twilio not configured" };

  try {
  const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ To: `+91${phone}`, From: from, Body: message }),
  });
  return { channel: "sms", sent: response.ok, reason: response.ok ? undefined : await response.text() };
  } catch (error) { return { channel: "sms", sent: false, reason: error instanceof Error ? error.message : "SMS delivery failed" }; }
}

async function sendEmail(email: string, subject: string, message: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) return { channel: "email", sent: false, reason: "Resend not configured" };

  try {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [email], subject, text: message }),
  });
  return { channel: "email", sent: response.ok, reason: response.ok ? undefined : await response.text() };
  } catch (error) { return { channel: "email", sent: false, reason: error instanceof Error ? error.message : "Email delivery failed" }; }
}

export async function notifyDonor(payload: NotificationPayload) {
  if (process.env.NOTIFICATIONS_ENABLED !== "true") {
    return [
      { channel: "sms", sent: false, reason: "Notifications disabled until live testing is enabled" },
      { channel: "email", sent: false, reason: "Notifications disabled until live testing is enabled" },
    ];
  }

  const message = payload.type === "registration"
    ? `Thank you, ${payload.name}, for joining the Uttarakhand Blood-Bank voluntary donor network. Your request is pending administrator approval.`
    : `Thank you, ${payload.name}, for joining the Uttarakhand Blood-Bank voluntary donor network. Your membership request has been approved.`;

  const subject = payload.type === "registration" ? "Blood-Bank registration received" : "Blood-Bank membership approved";
  const results = await Promise.all([sendSms(payload.mobileNumber, message), sendEmail(payload.email, subject, message)]);
  return results;
}
