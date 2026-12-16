"use client";

import { useEffect, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";

interface Notice { _id: string; title: string; category: string; description: string; publishedAt?: string; createdAt: string; expiresAt?: string }
const categories = ["", "BLOOD_DONATION_CAMP", "AWARENESS", "PLATFORM_ANNOUNCEMENT", "IMPORTANT_UPDATE", "PARTNER_UPDATE"];

export default function NotificationsPage() {
  const [items, setItems] = useState<Notice[]>([]);
  const [category, setCategory] = useState("");
  const [readIds, setReadIds] = useState<string[]>([]);
  const [error, setError] = useState("");

  useEffect(() => { const timer = setTimeout(() => { try { setReadIds(JSON.parse(localStorage.getItem("bloodbank-public-notification-reads") || "[]")); } catch { setReadIds([]); } }, 0); return () => clearTimeout(timer); }, []);
  useEffect(() => {
    const query = category ? `?category=${encodeURIComponent(category)}` : "";
    fetch(`/api/notifications${query}`, { cache: "no-store" }).then((response)=>response.json()).then((data)=>setItems(data.notifications || [])).catch(()=>setError("Notifications are temporarily unavailable"));
  }, [category]);

  function markRead(id: string) {
    const next = [...new Set([...readIds, id])]; setReadIds(next); localStorage.setItem("bloodbank-public-notification-reads", JSON.stringify(next));
  }
  function markAllRead() {
    const next = [...new Set([...readIds, ...items.map((item)=>item._id)])]; setReadIds(next); localStorage.setItem("bloodbank-public-notification-reads", JSON.stringify(next));
  }

  return (
    <main className="inner-page">
      <section className="page-banner"><div><span className="kicker">Blood-Bank updates</span><h1>Notifications</h1><p>Public campaigns and announcements. Emergency requests are shared only with appropriately targeted, opted-in recipients.</p></div></section>
      <section className="content-shell">
        <div className="notification-toolbar"><label>Category<select value={category} onChange={(event)=>setCategory(event.target.value)}>{categories.map((item)=><option value={item} key={item}>{item ? item.replaceAll("_", " ") : "All categories"}</option>)}</select></label><button className="view-button" onClick={markAllRead}><CheckCheck size={16}/> Mark all read</button></div>
        {error && <p className="form-notice error">{error}</p>}
        <div className="public-notification-list">{items.length ? items.map((item)=><article className={readIds.includes(item._id) ? "read" : "unread"} key={item._id}><div className="public-notice-icon"><Bell size={18}/></div><div className="public-notice-copy"><span className="kicker">{item.category.replaceAll("_", " ")}</span><h2>{item.title}</h2><p>{item.description}</p><time>{new Date(item.publishedAt || item.createdAt).toLocaleDateString()}</time></div>{!readIds.includes(item._id) && <button className="text-button" onClick={()=>markRead(item._id)}>Mark read</button>}</article>) : <div className="campaign-empty"><h2>No public announcements</h2><p>Approved campaigns and public updates will appear here.</p></div>}</div>
      </section>
    </main>
  );
}
