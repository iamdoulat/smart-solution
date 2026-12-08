import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog & Machinery News",
  description:
    "Latest garment machinery news, industrial sewing machine updates, and technical articles from Smart Solution Bangladesh.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "https://smartsolution-bd.com/blog",
    title: "Blog & Machinery News",
    description:
      "Latest garment machinery news, industrial sewing machine updates, and technical articles from Smart Solution Bangladesh.",
  },
};
import { ArrowRight, Calendar, ChevronRight, Newspaper, User } from "lucide-react";
import { getAllPosts } from "@/lib/wordpress";

async function BlogListContent({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<{ page?: string }>;
}) {
  const sp = await searchParamsPromise;
  const page = Math.max(1, Number(sp.page || 1));
  const { posts, total, totalPages } = await getAllPosts(page, 12);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-16">
      {/* Breadcrumb */}
      <nav className="mb-5 flex items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-[#1A5DA7]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-gray-800">Blog</span>
      </nav>

      {/* Hero Banner */}
      <div className="relative mb-10 overflow-hidden rounded-3xl bg-[#121619] px-6 py-10 text-center text-white shadow-xl sm:px-12 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-64 w-64 rounded-full bg-[#1A5DA7]/25 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-[#86bc42]/20 blur-[90px]"
        />

        <div className="relative mx-auto max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#86bc42]/40 bg-[#86bc42]/15 px-3.5 py-1 text-xs font-bold text-[#b5e877]">
            <Newspaper className="h-3.5 w-3.5" />
            <span>Machinery News &amp; Updates ({total} Articles)</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Smart Solution{" "}
            <span className="bg-gradient-to-r from-[#5fa4ef] to-[#86bc42] bg-clip-text text-transparent">
              Blog &amp; Guides
            </span>
          </h1>
          <p className="mt-2.5 text-sm text-gray-300 sm:text-base">
            Latest industrial sewing machinery announcements, automation
            systems, and RMG factory insights in Bangladesh.
          </p>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
          <p className="text-base font-bold text-gray-800">No blog posts found</p>
          <Link
            href="/"
            className="mt-4 inline-block rounded-xl bg-[#86bc42] px-5 py-2.5 text-sm font-bold text-white"
          >
            Back to Home
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-[0_2px_14px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#86bc42]/60 hover:shadow-[0_14px_30px_rgba(26,93,167,0.1)]"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100"
                >
                  {post.featuredImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.featuredImage}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs font-medium text-gray-400">
                      Smart Solution Blog
                    </div>
                  )}
                </Link>

                <Link
                  href={`/blog/${post.slug}`}
                  className="bg-[#23282d] px-5 py-3.5 transition-colors group-hover:bg-[#1a2024]"
                >
                  <h2 className="line-clamp-2 min-h-[2.75rem] text-sm leading-snug font-bold text-white transition-colors group-hover:text-[#b5e877]">
                    {post.title}
                  </h2>
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-gray-500">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#5d8b24]">
                      <User className="h-3.5 w-3.5" />
                      {post.authorName}
                    </span>
                    <span className="text-gray-300">|</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#1A5DA7]" />
                      {post.date}
                    </span>
                  </div>

                  <p className="line-clamp-3 flex-1 text-xs leading-relaxed text-gray-600 sm:text-sm">
                    {post.excerpt}
                  </p>

                  <div className="mt-4 flex justify-end border-t border-gray-100 pt-3">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] px-4 py-1.5 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-3">
              {page > 1 && (
                <Link
                  href={`/blog?page=${page - 1}`}
                  className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-[#1A5DA7]"
                >
                  Previous
                </Link>
              )}
              <span className="text-sm font-medium text-gray-600">
                Page {page} of {totalPages}
              </span>
              {page < totalPages && (
                <Link
                  href={`/blog?page=${page + 1}`}
                  className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-[#1A5DA7]"
                >
                  Next
                </Link>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="h-96 animate-pulse rounded-2xl bg-gray-200" />
        </div>
      }
    >
      <BlogListContent searchParamsPromise={searchParams} />
    </Suspense>
  );
}
