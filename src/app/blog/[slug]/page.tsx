import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Breadcrumb } from "@/components/Breadcrumb";
import { CTASection } from "@/components/CTASection";
import { ArticleSchema } from "@/components/schema/Article";
import { getBlogPost, listBlogPosts } from "@/lib/blog";

interface BlogPostPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return listBlogPosts().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} | Entomon Pune Blog`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      images: post.ogImage ? [post.ogImage] : undefined,
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  return (
    <>
      <ArticleSchema
        title={post.title}
        description={post.description}
        slug={post.slug}
        datePublished={post.date}
        image={post.ogImage}
        author={post.author}
      />

      <Breadcrumb
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: post.title, href: `/blog/${post.slug}` },
        ]}
      />

      <article
        lang={post.language ?? "en"}
        className="container mx-auto pt-8 pb-16 max-w-3xl"
      >
        <header>
          {post.category ? (
            <div className="text-xs font-semibold text-brand-500 uppercase tracking-wide">
              {post.category}
            </div>
          ) : null}
          <h1 className="mt-2 font-primary text-3xl sm:text-4xl font-bold text-brand-700 leading-tight">
            {post.title}
          </h1>
          <p className="mt-3 text-lg text-body/80">{post.description}</p>
          <div className="mt-4 text-xs text-body/50">
            {new Date(post.date).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
            {post.author ? ` · by ${post.author}` : ""}
          </div>
        </header>

        <div className="prose-entomon mt-8">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>

        <footer className="mt-12 border-t border-brand-100 pt-6">
          <Link
            href="/blog"
            className="text-brand-700 font-semibold hover:underline"
          >
            ← Back to all posts
          </Link>
        </footer>
      </article>

      <CTASection />
    </>
  );
}
