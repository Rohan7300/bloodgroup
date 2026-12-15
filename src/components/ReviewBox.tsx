"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

interface Review { name: string; rating: number; message: string }

export default function ReviewBox() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [notice, setNotice] = useState("");

  async function load() {
    try { const data = await fetch("/api/reviews", { cache: "no-store" }).then((response) => response.json()); setReviews(Array.isArray(data) ? data : []); } catch { setReviews([]); }
  }

  useEffect(() => {
    let active = true;
    fetch("/api/reviews", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => { if (active) setReviews(Array.isArray(data) ? data : []); })
      .catch(() => { if (active) setReviews([]); });
    return () => { active = false; };
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    const response = await fetch("/api/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, rating, message }) });
    const data = await response.json();
    if (!response.ok) { setNotice(data.error || "Could not submit review"); return; }
    setNotice(data.message); setName(""); setMessage(""); setRating(5); load();
  }

  return (
    <section className="review-section">
      <div className="thought-heading"><span className="kicker">Service reviews</span><h2>How was your experience?</h2></div>
      <form className="review-form" onSubmit={submit}>
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" required />
        <div className="rating-row" aria-label="Rating">{[1,2,3,4,5].map((value)=><button key={value} type="button" className={value <= rating ? "active" : ""} onClick={()=>setRating(value)} aria-label={`${value} stars`}><Star size={20} fill="currentColor" /></button>)}</div>
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={4} placeholder="Write a review about the Blood-Bank service..." required />
        <button className="button button-primary" type="submit">Submit Review</button>
      </form>
      {notice && <p className="review-notice">{notice}</p>}
      {reviews.length > 0 && <div className="review-grid">{reviews.map((review, index)=><article key={`${review.name}-${index}`}><strong>{review.name}</strong><span>{"★".repeat(review.rating)}{"☆".repeat(5-review.rating)}</span><p>{review.message}</p></article>)}</div>}
    </section>
  );
}
