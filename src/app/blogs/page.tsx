import Link from "next/link";
import ThoughtWall from "@/components/ThoughtWall";
import ReviewBox from "@/components/ReviewBox";
import { blogPosts } from "@/lib/blogPosts";

export const instant = false;

export default function BlogsPage() {
  return (
    <main className="inner-page">
      <section className="page-banner"><div><span className="kicker">Health journal</span><h1>Knowledge for healthier communities</h1><p>Evidence-aware educational articles for donation and preventive health.</p></div></section>
      <section className="content-shell">
        <div className="blog-grid">{blogPosts.map((post)=><article className="blog-card" key={post.slug}><span>{post.category}</span><h2>{post.title}</h2><h3>{post.titleHindi}</h3><p>{post.description}</p><p className="hindi-copy">{post.descriptionHindi}</p><Link href={`/blogs/${post.slug}`}>Read article / लेख पढ़ें</Link></article>)}</div>
        <ThoughtWall />
        <ReviewBox />
      </section>
    </main>
  );
}
