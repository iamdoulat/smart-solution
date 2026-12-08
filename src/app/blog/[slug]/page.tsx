import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  Newspaper,
  PhoneCall,
  Tag,
  User,
} from "lucide-react";
import { getLatestPosts, getPostBySlug } from "@/lib/wordpress";
import { getCategories } from "@/lib/woocommerce";

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  const title = stripHtml(post.title);
  const desc =
    stripHtml(post.excerpt || post.content || "").slice(0, 160) ||
    title;

  return {
    title,
    description: desc,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      publishedTime: post.date,
      url: `https://smartsolution-bd.com/blog/${slug}`,
      title,
      description: desc,
      ...(post.featuredImage ? { images: [{ url: post.featuredImage, alt: title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
      ...(post.featuredImage ? { images: [post.featuredImage] } : {}),
    },
  };
}

async function BlogPostContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const [post, recentPosts, categories] = await Promise.all([
    getPostBySlug(slug),
    getLatestPosts(4),
    getCategories(),
  ]);

  if (!post) {
    notFound();
  }

  const otherPosts = recentPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const plainWordCount = post.content
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/).length;
  const readMinutes = Math.max(1, Math.ceil(plainWordCount / 200));

  const whatsappUrl = `https://wa.me/8801777798986?text=${encodeURIComponent(
    `Hello Smart Solution, I read your article "${post.title}" and would like more details.`
  )}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-16">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-[#1A5DA7]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/blog" className="hover:text-[#1A5DA7]">
          Blog
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="line-clamp-1 font-semibold text-gray-800">
          {post.title}
        </span>
      </nav>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Main Article Column */}
        <article className="overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-xs lg:col-span-8">
          {/* Uncropped Featured Image Stage */}
          {post.featuredImage && (
            <div className="flex max-h-[26rem] w-full items-center justify-center overflow-hidden border-b border-gray-100 bg-gray-50 p-4 sm:p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.featuredImage}
                alt={post.title}
                className="max-h-[23rem] w-auto rounded-xl object-contain shadow-xs"
              />
            </div>
          )}

          <div className="p-6 sm:p-9">
            {/* Category & Read Time */}
            <div className="mb-4 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1A5DA7]/10 to-[#86bc42]/15 px-3 py-1 font-bold text-[#1A5DA7]">
                <Newspaper className="h-3.5 w-3.5 text-[#86bc42]" />
                <span>Machinery News &amp; Updates</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 font-semibold text-gray-600">
                <Clock className="h-3.5 w-3.5 text-gray-500" />
                <span>{readMinutes} min read</span>
              </span>
            </div>

            <h1 className="text-2xl leading-tight font-extrabold tracking-tight text-[#121619] sm:text-3xl">
              {post.title}
            </h1>

            {/* Author & Date Meta */}
            <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-gray-100 pb-5 text-xs text-gray-500">
              <span className="inline-flex items-center gap-1.5 font-bold text-[#5d8b24]">
                <User className="h-3.5 w-3.5" />
                {post.authorName}
              </span>
              <span className="text-gray-300">|</span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Calendar className="h-3.5 w-3.5 text-[#1A5DA7]" />
                {post.date}
              </span>
            </div>

            {/* Article Content */}
            <div
              className="wp-content mt-6 text-sm leading-relaxed text-gray-700 sm:text-base [&_a]:font-semibold [&_a]:text-[#1A5DA7] [&_a]:underline [&_img]:my-4 [&_img]:rounded-xl"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Bottom Action Bar */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#1A5DA7]/15 bg-gradient-to-r from-[#f5f8fc] to-[#f7faf4] p-5">
              <div>
                <h2 className="text-sm font-extrabold text-[#121619]">
                  Interested in this machinery or spare parts?
                </h2>
                <p className="mt-0.5 text-xs text-gray-600">
                  Contact Smart Solution Bangladesh for availability, demo, or
                  factory pricing.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#1eb857]"
                >
                  <span>WhatsApp Inquiry</span>
                </a>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] px-4 py-2 text-xs font-bold text-white shadow-xs hover:opacity-95"
                >
                  <span>Browse Catalog</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="mt-6 border-t border-gray-100 pt-5">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A5DA7] hover:text-[#86bc42]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Homepage</span>
              </Link>
            </div>
          </div>
        </article>

        {/* Right Sidebar */}
        <aside className="space-y-5 lg:col-span-4">
          {/* Direct Inquiry Card */}
          <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
            <h2 className="border-b border-gray-100 pb-3 text-sm font-extrabold tracking-wide text-[#121619] uppercase">
              Sales &amp; Technical Desk
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-gray-600">
              Speak directly with our Uttara, Dhaka team for machine pricing,
              spare part numbers, and factory setup support.
            </p>
            <div className="mt-4 space-y-2.5">
              <a
                href="tel:+8809696046320"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#1A5DA7]/25 bg-[#1A5DA7]/5 px-4 py-2.5 text-xs font-extrabold text-[#1A5DA7] hover:bg-[#1A5DA7] hover:text-white"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Call +880-9696-046320</span>
              </a>
              <Link
                href="/page/contact-us"
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:opacity-95"
              >
                <span>Request Bulk Quotation</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Recent Articles Card */}
          {otherPosts.length > 0 && (
            <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
              <h2 className="border-b border-gray-100 pb-3 text-sm font-extrabold tracking-wide text-[#121619] uppercase">
                More Articles
              </h2>
              <ul className="mt-4 space-y-4">
                {otherPosts.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/blog/${item.slug}`}
                      className="group flex items-start gap-3"
                    >
                      <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-gray-50">
                        {item.featuredImage ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.featuredImage}
                            alt={item.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[10px] text-gray-400">
                            Blog
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="line-clamp-2 text-xs font-bold text-[#121619] transition-colors group-hover:text-[#1A5DA7]">
                          {item.title}
                        </h3>
                        <span className="mt-1 block text-[11px] text-gray-400">
                          {item.date}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Quick Categories */}
          <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
            <h2 className="border-b border-gray-100 pb-3 text-sm font-extrabold tracking-wide text-[#121619] uppercase">
              Browse Categories
            </h2>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {categories.slice(0, 8).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/shop?category=${encodeURIComponent(
                    String(cat.id > 1000 ? cat.id : cat.slug)
                  )}`}
                  className="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-colors hover:border-[#86bc42] hover:bg-[#86bc42]/10 hover:text-[#5d8b24]"
                >
                  <Tag className="h-3 w-3 text-[#1A5DA7]" />
                  <span>{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="h-[32rem] animate-pulse rounded-2xl bg-gray-200" />
        </div>
      }
    >
      <BlogPostContent paramsPromise={params} />
    </Suspense>
  );
}
