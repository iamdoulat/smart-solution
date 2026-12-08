import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ChevronRight,
  FileText,
  Headphones,
  PhoneCall,
  RefreshCw,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { getWPPageBySlug } from "@/lib/wordpress";

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getWPPageBySlug(slug);
  if (!page) {
    return { title: "Page Not Found" };
  }
  const title = stripHtml(page.title);
  const desc =
    stripHtml(page.excerpt || page.content || "").slice(0, 160) ||
    `${title} — Smart Solution Bangladesh.`;

  return {
    title,
    description: desc,
    alternates: { canonical: `/page/${slug}` },
    openGraph: {
      type: "website",
      url: `https://smartsolution-bd.com/page/${slug}`,
      title,
      description: desc,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
    },
  };
}

const INFO_LINKS = [
  { slug: "return-policy", label: "Return Policy" },
  { slug: "privacy-policy", label: "Privacy Policy" },
  { slug: "terms-of-use", label: "Terms of Use" },
  { slug: "faq", label: "FAQ" },
  { slug: "service-support", label: "Service & Support" },
  { slug: "services", label: "Services" },
  { slug: "about-us", label: "About Us" },
  { slug: "contact-us", label: "Contact Us" },
];

function getPageMeta(slug: string) {
  switch (slug) {
    case "return-policy":
      return {
        badge: "Replacement & Returns",
        subtitle:
          "Clear guidelines for spare parts returns, replacements, and factory order claims.",
        Icon: RefreshCw,
      };
    case "privacy-policy":
      return {
        badge: "Data & Privacy",
        subtitle:
          "How Smart Solution Bangladesh protects your account, order, and company information.",
        Icon: ShieldCheck,
      };
    case "terms-of-use":
      return {
        badge: "Legal & Terms",
        subtitle:
          "Terms and conditions governing orders, quotations, and use of Smart Solution services.",
        Icon: Scale,
      };
    default:
      return {
        badge: "Smart Solution Information",
        subtitle:
          "Official information and policies from Smart Solution Bangladesh.",
        Icon: FileText,
      };
  }
}

async function WPPageContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const page = await getWPPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const meta = getPageMeta(slug);
  const HeaderIcon = meta.Icon;

  return (
    <div className="pb-16">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-6">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500">
          <Link href="/" className="hover:text-[#1A5DA7]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span
            className="font-semibold text-gray-800"
            dangerouslySetInnerHTML={{ __html: page.title }}
          />
        </nav>
      </div>

      {/* Hero Banner */}
      <section className="mx-auto mt-4 max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-3xl bg-[#121619] px-6 py-10 text-white shadow-xl sm:px-12 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#86bc42]/20 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#1A5DA7]/25 blur-[100px]"
          />

          <div className="relative max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#86bc42]/40 bg-[#86bc42]/15 px-3.5 py-1 text-xs font-bold text-[#b5e877]">
              <HeaderIcon className="h-3.5 w-3.5" />
              <span>{meta.badge}</span>
            </div>

            <h1
              className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
              dangerouslySetInnerHTML={{ __html: page.title }}
            />

            <p className="mt-2.5 text-sm leading-relaxed text-gray-300 sm:text-base">
              {meta.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* 2-Column Content & Policy Navigation */}
      <section className="mx-auto mt-8 max-w-7xl px-4">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Main Policy / Content Card */}
          <article className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-xs sm:p-10 lg:col-span-8">
            <div
              className="wp-content text-sm leading-relaxed text-gray-700 sm:text-[15px] [&_a]:font-semibold [&_a]:text-[#1A5DA7] [&_a]:underline [&_h2]:mt-6 [&_h2]:border-b [&_h2]:border-gray-100 [&_h2]:pb-2 [&_h2]:text-lg [&_h2]:font-extrabold [&_h2]:text-[#121619] [&_h3]:mt-5 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-[#121619] [&_li]:my-1"
              dangerouslySetInnerHTML={{ __html: page.content }}
            />
          </article>

          {/* Sidebar */}
          <aside className="space-y-5 lg:col-span-4">
            {/* Quick Policy Navigation */}
            <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
              <h2 className="border-b border-gray-100 pb-3 text-sm font-extrabold tracking-wide text-[#121619] uppercase">
                Information &amp; Policies
              </h2>
              <ul className="mt-3 space-y-1 text-xs sm:text-sm">
                {INFO_LINKS.map((item) => {
                  const active = item.slug === slug;
                  return (
                    <li key={item.slug}>
                      <Link
                        href={`/page/${item.slug}`}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 font-semibold transition-colors ${
                          active
                            ? "bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] text-white shadow-xs"
                            : "text-gray-700 hover:bg-gray-50 hover:text-[#1A5DA7]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="h-3.5 w-3.5 opacity-70" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Direct Support Card */}
            <div className="rounded-2xl border border-[#1A5DA7]/20 bg-gradient-to-br from-[#f5f8fc] to-[#f7faf4] p-5 shadow-xs">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#121619]">
                <Headphones className="h-4.5 w-4.5 text-[#1A5DA7]" />
                <span>Questions About Policies?</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
                Contact our Uttara, Dhaka team for order assistance, returns, or
                wholesale RMG inquiries.
              </p>
              <div className="mt-4 space-y-2">
                <a
                  href="tel:+8809696046320"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#1A5DA7]/25 bg-white px-4 py-2.5 text-xs font-extrabold text-[#1A5DA7] hover:bg-[#1A5DA7] hover:text-white"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>+880-9696-046320</span>
                </a>
                <Link
                  href="/page/contact-us"
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:opacity-95"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default function DynamicWPPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="h-96 animate-pulse rounded-2xl bg-gray-200" />
        </div>
      }
    >
      <WPPageContent paramsPromise={params} />
    </Suspense>
  );
}
