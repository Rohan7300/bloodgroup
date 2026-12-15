import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <section className="emergency-band" aria-label="Emergency blood contacts">
        <div><span>Need blood urgently?</span><strong>Call now for help</strong></div>
        <a href="tel:+919837456210"><strong>Rohan Bisht</strong><span>+91 98374 56210</span></a>
        <a href="tel:+919756821430"><strong>Anjali Rawat</strong><span>+91 97568 21430</span></a>
      </section>
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <h3>Blood-Bank</h3>
            <p>Your one registration can become someone&apos;s second chance at life.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="footer-links">
              <Link href="/donors">Find Donors</Link>
              <Link href="/register">Become a Donor</Link>
              <Link href="/about">About Us</Link>
              <Link href="/partners/register">Hospital / NGO Portal</Link>
              <Link href="/need-blood">Request Blood</Link>
              <Link href="/campaigns">Donation Campaigns</Link>
              <Link href="/notifications">Notifications</Link>
            </div>
          </div>
          <div>
            <h3>Learn</h3>
            <div className="footer-links">
              <Link href="/blogs">Health Blog</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/admin/login">Admin Login</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">© 2026 Blood-Bank. We care about your family.</div>
      </div>
    </footer>
  );
}
