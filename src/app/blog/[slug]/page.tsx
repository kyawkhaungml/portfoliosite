import { getBlogPosts, getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: {
    slug: string;
  };
}): Promise<Metadata | undefined> {
  let post = await getPost(params.slug);

  let {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata;
  let ogImage = image ? `${DATA.url}${image}` : `${DATA.url}/og?title=${title}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `${DATA.url}/blog/${post.slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function Blog({
  params,
}: {
  params: {
    slug: string;
  };
}) {
  let post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <main
      id="blog"
      className="mx-auto min-h-screen max-w-2xl animate-fade-in px-8 pb-24 pt-10 sm:px-12"
    >
      <Link
        href="/blog"
        className="font-mono text-xs text-zanah/50 transition-colors hover:text-zanah"
      >
        ← back
      </Link>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `${DATA.url}${post.metadata.image}`
              : `${DATA.url}/og?title=${post.metadata.title}`,
            url: `${DATA.url}/blog/${post.slug}`,
            author: {
              "@type": "Person",
              name: DATA.name,
            },
          }),
        }}
      />
      <h1 className="title dot-text gradient gradient-static mt-12 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
        {post.metadata.title}
      </h1>
      <div className="mb-10 mt-4 flex items-center justify-between">
        <Suspense fallback={<p className="h-5" />}>
          <p className="font-mono text-xs text-zanah/40">
            {formatDate(post.metadata.publishedAt)}
          </p>
        </Suspense>
      </div>
      <article
        className="prose prose-invert max-w-none font-body text-zanah/80 prose-headings:font-display prose-headings:text-zanah prose-a:text-zanah/70 prose-a:underline-offset-4 hover:prose-a:text-zanah prose-pre:border prose-pre:border-zanah/10 prose-pre:bg-my-grey sm:prose-lg"
        dangerouslySetInnerHTML={{ __html: post.source }}
      ></article>
    </main>
  );
}
