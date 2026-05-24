import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { listBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Pest Control Blog | Pune Tips, Pricing & How-Tos — Entomon",
  description:
    "Practical pest control tips, pricing guides and how-tos written for Pune homes and businesses. Updated weekly by the Entomon team.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const posts = listBlogPosts();

  return (
    <>
      <Breadcrumb
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
        ]}
      />

      <section className="container mx-auto pt-8 pb-12">
        <h1 className="font-primary text-3xl sm:text-4xl font-bold text-brand-700">
          The Entomon Pune Pest Control Blog
        </h1>
        <p className="mt-3 text-body/70 max-w-3xl">
          Practical, Pune-specific articles on termites, cockroaches, bed
          bugs, mosquitoes, rodents and more — including pricing guides,
          DIY-vs-pro comparisons, and locality-by-locality patterns we see
          across the city.
        </p>

        {posts.length === 0 ? (
          <p className="mt-12 text-body/70">
            No posts published yet. Check back soon.
          </p>
        ) : (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block bg-white rounded-lg border border-brand-100 p-5 hover:border-brand-500 hover:bg-brand-50 transition h-full"
                >
                  {post.category ? (
                    <div className="text-xs font-semibold text-brand-500 uppercase tracking-wide">
                      {post.category}
                    </div>
                  ) : null}
                  <h2 className="mt-2 font-primary text-lg font-bold text-brand-700">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-body/80 line-clamp-3">
                    {post.description}
                  </p>
                  <div className="mt-4 text-xs text-body/50">
                    {new Date(post.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
