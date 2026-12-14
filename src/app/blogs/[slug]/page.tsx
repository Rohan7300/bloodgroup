import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Lightbulb } from "lucide-react";
import { blogPosts } from "@/lib/blogPosts";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <main className="article-page">
      <Link className="text-link" href="/blogs"><ArrowLeft size={16}/> Back to health blog</Link>
      <span className="kicker" style={{ display: "block", marginTop: 28 }}>{post.category}</span>
      <h1>{post.title}</h1>
      <h2 className="hindi-title">{post.titleHindi}</h2>
      <p className="article-intro">{post.description}</p>
      <p className="article-intro hindi-copy">{post.descriptionHindi}</p>
      <section className="tips-panel">
        <h2><Lightbulb size={20} style={{ marginRight: 8, verticalAlign: "middle", color: "var(--red)" }} />Practical tips</h2>
        <ul>{post.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
        <h3>हिंदी में मुख्य सुझाव</h3>
        <ul>{(post.tipsHindi || []).map((tip) => <li key={tip}>{tip}</li>)}</ul>
      </section>
      <p className="medical-note">Educational information only. This article does not replace diagnosis or advice from a qualified healthcare professional. Consult a doctor for persistent symptoms or medical decisions.</p>
    </main>
  );
}
