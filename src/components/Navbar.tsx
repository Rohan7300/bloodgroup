"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  Droplet,
  HeartHandshake,
  Home,
  Info,
  Menu,
  Search,
  X,
} from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const navigation = [
  { href: "/", label: "Home", icon: Home },
  { href: "/donors", label: "Find Donors", icon: Search },
  { href: "/need-blood", label: "Need Blood", icon: Droplet },
  { href: "/about", label: "About", icon: Info },
  { href: "/blogs", label: "Health Blog", icon: BookOpen },
  { href: "/campaigns", label: "Campaigns", icon: CalendarDays },
  { href: "/notifications", label: "Updates", icon: Bell },
  { href: "/partners/register", label: "Organizations", icon: Building2 },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  return (
    <header className="navbar">
      <nav className="nav-inner" aria-label="Main navigation">
        <Link className="brand" href="/" onClick={closeMenu}>
          <span className="brand-mark"><Droplet size={21} fill="currentColor" /></span>
          <span>Blood-Bank</span>
        </Link>

        <div className="nav-links nav-desktop-links">
          {navigation.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={pathname === href ? "nav-active" : ""}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
          <ThemeToggle />
          <Link className="nav-register" href="/register">Become a Donor</Link>
        </div>

        <button
          className="mobile-nav-trigger"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
          <span>{menuOpen ? "Close" : "Menu"}</span>
        </button>
      </nav>

      {menuOpen && (
        <button
          className="mobile-nav-backdrop"
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
      )}

      <aside
        id="mobile-navigation"
        className={`mobile-nav-drawer ${menuOpen ? "is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-nav-heading">
          <div>
            <span className="mobile-nav-eyebrow">BLOOD-BANK</span>
            <h2>Where every drop matters.</h2>
            <p>Find help, give hope, save lives.</p>
          </div>
          <button className="mobile-nav-close" type="button" aria-label="Close menu" onClick={closeMenu}>
            <X size={20} />
          </button>
        </div>

        <div className="mobile-nav-section-label">EXPLORE</div>
        <div className="mobile-nav-items">
          {navigation.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
            return (
              <Link
                key={href}
                href={href}
                className={`mobile-nav-link ${active ? "is-active" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span className="mobile-nav-icon"><Icon size={19} strokeWidth={2} /></span>
                <span>{label}</span>
                <ArrowUpRight className="mobile-nav-arrow" size={16} />
              </Link>
            );
          })}
        </div>

        <div className="mobile-nav-bottom">
          <div className="mobile-nav-theme"><span>Appearance</span><ThemeToggle /></div>
          <Link className="mobile-nav-cta" href="/register" onClick={closeMenu}>
            <HeartHandshake size={19} />
            <span>Become a Donor</span>
            <ArrowUpRight size={17} />
          </Link>
          <p className="mobile-nav-footnote">A small act can make a life-changing difference.</p>
        </div>
      </aside>
    </header>
  );
}
