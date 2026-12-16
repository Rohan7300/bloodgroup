"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  BookOpen,
  Bell,
  Building2,
  ChevronRight,
  Droplet,
  Handshake,
  House,
  Info,
  LogIn,
  Megaphone,
  Menu,
  Search,
  Siren,
  UserPlus,
  X,
} from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

type IconType = ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
type NavItem = { href: string; label: string; icon: IconType; match?: string };

// Width below which the sidebar drawer replaces the horizontal bar (keep in sync with globals.css).
const DRAWER_MAX_WIDTH = 1160;

const mainLinks: NavItem[] = [
  { href: "/", label: "Home", icon: House },
  { href: "/donors", label: "Find Donors", icon: Search },
  { href: "/need-blood", label: "Need Blood", icon: Droplet },
];
const learnLinks: NavItem[] = [
  { href: "/about", label: "About", icon: Info },
  { href: "/blogs", label: "Health Blog", icon: BookOpen },
  { href: "/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/notifications", label: "Updates", icon: Bell },
];
const partnerLinks: NavItem[] = [
  { href: "/partners/register", label: "Organizations", icon: Building2, match: "/partners" },
  { href: "/partners/login", label: "Partner login", icon: LogIn },
];
const desktopLinks: NavItem[] = [...mainLinks, ...learnLinks, partnerLinks[0]];

function isActive(pathname: string, item: NavItem) {
  const base = item.match ?? item.href;
  return base === "/" ? pathname === "/" : pathname === base || pathname.startsWith(`${base}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  // The drawer counts as open only for the page it was opened on, so any navigation closes it without an effect.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const closeRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenFor(null); };
    const onResize = () => { if (window.innerWidth > DRAWER_MAX_WIDTH) setOpenFor(null); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  useEffect(() => {
    if (open) closeRef.current?.focus();
    else if (wasOpen.current) toggleRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  const renderLink = (item: NavItem) => {
    const Icon = item.icon;
    const active = isActive(pathname, item);
    return (
      <Link key={item.href} href={item.href} className="drawer-link" aria-current={active ? "page" : undefined}>
        <span className="drawer-link-icon"><Icon size={19} aria-hidden /></span>
        <span className="drawer-link-label">{item.label}</span>
        <ChevronRight className="drawer-link-chevron" size={17} aria-hidden />
      </Link>
    );
  };

  return (
    <header className={`navbar ${open ? "nav-open" : ""}`}>
      <nav className="nav-inner" aria-label="Main navigation">
        <Link className="brand" href="/">
          <span className="brand-mark"><Droplet size={21} fill="currentColor" /></span>
          Blood-Bank
        </Link>

        <div className="nav-desktop">
          {desktopLinks.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(pathname, item) ? "page" : undefined}>{item.label}</Link>
          ))}
          <ThemeToggle />
          <Link className="nav-cta" href="/register">Become a Donor</Link>
        </div>

        <div className="nav-mobile-controls">
          <Link className="nav-sos" href="/need-blood"><Siren size={15} aria-hidden /><span>Need blood</span></Link>
          <button
            ref={toggleRef}
            className="nav-toggle"
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpenFor(pathname)}
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      <div className={`nav-scrim ${open ? "is-open" : ""}`} onClick={() => setOpenFor(null)} aria-hidden />

      <aside
        id="mobile-drawer"
        className={`nav-drawer ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        inert={!open}
      >
        <div className="drawer-head">
          <Link className="brand" href="/">
            <span className="brand-mark"><Droplet size={21} fill="currentColor" /></span>
            <span className="drawer-brand-text">Blood-Bank<small>Donate blood, save lives</small></span>
          </Link>
          <div className="drawer-head-actions">
            <ThemeToggle />
            <button ref={closeRef} className="drawer-close" type="button" aria-label="Close navigation menu" onClick={() => setOpenFor(null)}>
              <X size={21} />
            </button>
          </div>
        </div>

        <div className="drawer-body">
          <Link className="drawer-emergency" href="/need-blood">
            <span className="drawer-emergency-icon"><Siren size={22} aria-hidden /></span>
            <span>
              <strong>Need blood urgently?</strong>
              <small>Send a request to nearby donors</small>
            </span>
            <ChevronRight size={18} aria-hidden />
          </Link>

          <p className="drawer-heading">Menu</p>
          <div className="drawer-group">{mainLinks.map(renderLink)}</div>

          <p className="drawer-heading">Learn &amp; Get Involved</p>
          <div className="drawer-group">{learnLinks.map(renderLink)}</div>

          <p className="drawer-heading"><Handshake size={13} aria-hidden /> For Organizations</p>
          <div className="drawer-group">{partnerLinks.map(renderLink)}</div>
        </div>

        <div className="drawer-foot">
          <Link className="drawer-cta" href="/register"><UserPlus size={18} aria-hidden />Become a Donor</Link>
        </div>
      </aside>
    </header>
  );
}
