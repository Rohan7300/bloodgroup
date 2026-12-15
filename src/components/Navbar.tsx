"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Droplet, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header className="navbar">
      <nav className="nav-inner" aria-label="Main navigation">
        <Link className="brand" href="/">
          <span className="brand-mark"><Droplet size={21} fill="currentColor" /></span>
          Blood-Bank
        </Link>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22}/> : <Menu size={22}/>}</button>
        <div className={`nav-links ${menuOpen ? "mobile-open" : ""}`}>
          <button className="sidebar-close" type="button" aria-label="Close navigation" onClick={()=>setMenuOpen(false)}><X size={20}/></button>
          <Link href="/" onClick={()=>setMenuOpen(false)}>Home</Link>
          <Link href="/donors" onClick={()=>setMenuOpen(false)}>Find Donors</Link>
          <Link href="/need-blood" onClick={()=>setMenuOpen(false)}>Need Blood</Link>
          <Link href="/about" onClick={()=>setMenuOpen(false)}>About</Link>
          <Link href="/blogs" onClick={()=>setMenuOpen(false)}>Health Blog</Link>
          <Link href="/campaigns" onClick={()=>setMenuOpen(false)}>Campaigns</Link>
          <Link href="/notifications" onClick={()=>setMenuOpen(false)}>Updates</Link>
          <Link href="/partners/register" onClick={()=>setMenuOpen(false)}>Organizations</Link>
          <ThemeToggle />
          <Link className="nav-register" href="/register" onClick={()=>setMenuOpen(false)}>Become a Donor</Link>
        </div>
      </nav>
      {menuOpen && <button className="nav-backdrop" type="button" aria-label="Close navigation" onClick={()=>setMenuOpen(false)} />}
    </header>
  );
}
