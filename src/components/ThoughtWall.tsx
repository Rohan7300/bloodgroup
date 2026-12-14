"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ThoughtWall() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [thought, setThought] = useState("");
  const [posts, setPosts] = useState([
    { name: "Nisha, Dehradun", title: "A donation that mattered", text: "A small donation can make a life-changing difference." },
    { name: "Vikram, Haridwar", title: "Prepare before donating", text: "Please keep your donation health certificate and follow medical advice." },
  ]);

  return (
    <section className="thought-wall">
      <div className="thought-heading"><span className="kicker">Community stories</span><h2>Share your experience</h2></div>
      <form className="thought-form" onSubmit={(event) => { event.preventDefault(); if (!name.trim() || !title.trim() || !thought.trim()) return; setPosts([{ name: name.trim(), title: title.trim(), text: thought.trim() }, ...posts]); setName(""); setTitle(""); setThought(""); }}>
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name and city" required />
        <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Story or blog title" required />
        <textarea value={thought} onChange={(event) => setThought(event.target.value)} rows={3} placeholder="Share a responsible, positive thought or blog story..." required />
        <button className="button button-primary" type="submit"><Send size={16}/> Post thought</button>
      </form>
      <div className="thought-grid">{posts.map((post, index) => <article key={`${post.name}-${index}`}><strong>{post.name}</strong><h3>{post.title}</h3><p>{post.text}</p></article>)}</div>
    </section>
  );
}
