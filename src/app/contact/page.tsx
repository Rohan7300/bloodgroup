export default function ContactPage() {
  return (
    <main className="inner-page">
      <section className="page-banner"><div><span className="kicker">Contact</span><h1>Talk with Blood-Bank</h1><p>For platform questions and privacy requests, send us a message.</p></div></section>
      <section className="content-shell"><form className="simple-form"><label>Name<input required placeholder="Your name" /></label><label>Email<input type="email" required placeholder="you@example.com" /></label><label>Message<textarea required rows={6} placeholder="How can we help?" /></label><button className="button button-primary" type="submit">Send Message</button></form></section>
    </main>
  );
}
