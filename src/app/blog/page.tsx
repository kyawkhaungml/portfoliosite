import { getBlogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export const metadata = {
  title: "Blog",
  description: "My thoughts on software development, life, and more.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const sorted = posts.sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime()
  );

  return (
    <main className="mx-auto min-h-screen max-w-2xl animate-fade-in px-8 pb-24 pt-10">
      <div className="flex justify-end">
        <Link
          href="/"
          className="font-mono text-xs text-zanah/50 transition-colors hover:text-zanah"
        >
          ← home
        </Link>
      </div>
      <h1 className="dot-text gradient mt-12 font-display text-3xl sm:text-4xl lg:text-5xl">
        Blog
      </h1>
      <p className="mt-3 font-mono text-xs uppercase tracking-widest text-zanah/40">
        some things i&apos;ve been thinking about
      </p>
      <div className="mt-10 border-t border-zanah/10">
        {sorted.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="flex items-baseline justify-between gap-6 border-b border-zanah/10 py-6 transition-colors hover:border-zanah/30"
          >
            <span className="font-body text-base sm:text-lg">{post.metadata.title}</span>
            <span className="flex-none font-mono text-xs text-zanah/40">
              {formatDate(post.metadata.publishedAt)}
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
