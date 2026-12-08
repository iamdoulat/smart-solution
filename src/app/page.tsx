import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgePercent,
  Calendar,
  Headphones,
  PackageCheck,
  Truck,
  User,
} from "lucide-react";
import { getProducts } from "@/lib/woocommerce";
import { getLatestPosts } from "@/lib/wordpress";
import { ProductCard } from "@/components/ProductCard";
import { HomeHero } from "@/components/HomeHero";

const SUPPLY_BRAND_LOGOS = [
  {
    name: "NAOMOTO",
    image: "/images/supply-brands/naomoto.jpg",
    href: "/shop?search=NAOMOTO",
  },
  {
    name: "WEI SHI MACHINERY",
    image: "/images/supply-brands/weishi.jpg",
    href: "/shop?search=WEISHI",
  },
  {
    name: "JUKI",
    image: "/images/supply-brands/juki.jpg",
    href: "/shop?search=JUKI",
  },
  {
    name: "YAMATO",
    image: "/images/supply-brands/yamato.jpg",
    href: "/shop?search=YAMATO",
  },
  {
    name: "EFATECH",
    image: "/images/supply-brands/efatech.jpg",
    href: "/shop?search=EFATECH",
  },
];

const FEATURED_BRAND_LOGOS = [
  {
    name: "JUKI",
    image: "/images/brands/juki.png",
    href: "/shop?search=JUKI",
  },
  {
    name: "YAMATO",
    image: "/images/brands/yamato.png",
    href: "/shop?search=YAMATO",
  },
  {
    name: "Eastman",
    image: "/images/brands/eastman.png",
    href: "/shop?search=Eastman",
  },
  {
    name: "HO HSING",
    image: "/images/brands/ho-hsing.png",
    href: "/shop?search=HO-HSING",
  },
  {
    name: "MERROW",
    image: "/images/brands/merrow.png",
    href: "/shop?search=Merrow",
  },
];

export const metadata: Metadata = {
  title: {
    absolute:
      "Smart Solution | Industrial Sewing Machine and Spare Parts Supplier in Bangladesh.",
  },
  description:
    "We are able to supply all kinds of sewing machines and original Spare Parts including YAMATO, JUKI, INVENTEX CAD/CAM, MERROW, SUPREME, HASHIMA, EFATECH, Jam International, CNDING, GBOS LASER, MKJ, HO-HSING, WEISHI, NISHO, RACING, SIRUBA, EASTMAN, NAOMOTO, SICAMA, GOANG LIH in Bangladesh.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    url: "https://smartsolution-bd.com/",
    siteName:
      "Smart Solution | Industrial Sewing Machine and Spare Parts Supplier in Bangladesh.",
    title:
      "Home - Smart Solution | Industrial Sewing Machine and Spare Parts Supplier in Bangladesh.",
    description:
      "Shop industrial sewing machines, servo motors, fusing belts, and genuine spare parts for JUKI, YAMATO, EFATECH, NAOMOTO, WEISHI, Racing, Hashima, and Eastman in Bangladesh.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Home - Smart Solution | Industrial Sewing Machine and Spare Parts Supplier in Bangladesh.",
    description:
      "Shop industrial sewing machines, servo motors, fusing belts, and genuine spare parts for JUKI, YAMATO, EFATECH, NAOMOTO, WEISHI, Racing, Hashima, and Eastman in Bangladesh.",
  },
};

export default async function HomePage() {
  const [featuredData, latestData, blogPosts] = await Promise.all([
    getProducts({ featured: true, perPage: 10 }),
    getProducts({ orderBy: "date", order: "desc", perPage: 10 }),
    getLatestPosts(3),
  ]);

  const featuredProducts =
    featuredData.products.length > 0
      ? featuredData.products
      : latestData.products.slice(0, 10);

  const marqueeBrands = [...FEATURED_BRAND_LOGOS, ...FEATURED_BRAND_LOGOS];

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <HomeHero />

      {/* Value Proposition Strip (White Combination with Brand Accents & Animated Icons) */}
      <section className="border-b border-gray-200/80 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-7 sm:grid-cols-2 lg:grid-cols-4">
          <div className="group flex items-center gap-4 rounded-2xl border border-gray-200/90 bg-[#f8faf7] p-4 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#86bc42] hover:bg-white hover:shadow-[0_10px_28px_rgba(134,188,66,0.14)]">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#86bc42]/30 bg-gradient-to-br from-[#86bc42]/15 to-[#1A5DA7]/10 text-[#5d8b24] shadow-xs transition-colors group-hover:from-[#86bc42] group-hover:to-[#6fa031] group-hover:text-white">
              <Truck className="icon-drive h-5.5 w-5.5" />
            </div>
            <div>
              <h3 className="text-[15px] font-bold tracking-tight text-[#121619]">
                We drive fast &amp; ship faster
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-gray-600">
                Rapid delivery across Dhaka, Gazipur, Savar &amp; Chattogram
              </p>
            </div>
          </div>

          <div className="group flex items-center gap-4 rounded-2xl border border-gray-200/90 bg-[#f8faf7] p-4 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1A5DA7]/60 hover:bg-white hover:shadow-[0_10px_28px_rgba(26,93,167,0.12)]">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#1A5DA7]/25 bg-gradient-to-br from-[#1A5DA7]/15 to-[#86bc42]/10 text-[#1A5DA7] shadow-xs transition-colors group-hover:from-[#1A5DA7] group-hover:to-[#2574cc] group-hover:text-white">
              <BadgePercent className="icon-savings h-5.5 w-5.5" />
            </div>
            <div>
              <h3 className="text-[15px] font-bold tracking-tight text-[#121619]">
                We save your more money
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-gray-600">
                Direct importer pricing &amp; bulk factory discounts
              </p>
            </div>
          </div>

          <div className="group flex items-center gap-4 rounded-2xl border border-gray-200/90 bg-[#f8faf7] p-4 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#86bc42] hover:bg-white hover:shadow-[0_10px_28px_rgba(134,188,66,0.14)]">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#86bc42]/30 bg-gradient-to-br from-[#86bc42]/15 to-[#1A5DA7]/10 text-[#5d8b24] shadow-xs transition-colors group-hover:from-[#86bc42] group-hover:to-[#6fa031] group-hover:text-white">
              <Award className="icon-quality h-5.5 w-5.5" />
            </div>
            <div>
              <h3 className="text-[15px] font-bold tracking-tight text-[#121619]">
                Original OEM Quality
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-gray-600">
                Verified genuine parts for JUKI, YAMATO &amp; Efatech
              </p>
            </div>
          </div>

          <div className="group flex items-center gap-4 rounded-2xl border border-gray-200/90 bg-[#f8faf7] p-4 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1A5DA7]/60 hover:bg-white hover:shadow-[0_10px_28px_rgba(26,93,167,0.12)]">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#1A5DA7]/25 bg-gradient-to-br from-[#1A5DA7]/15 to-[#86bc42]/10 text-[#1A5DA7] shadow-xs transition-colors group-hover:from-[#1A5DA7] group-hover:to-[#2574cc] group-hover:text-white">
              <Headphones className="icon-support h-5.5 w-5.5" />
            </div>
            <div>
              <h3 className="text-[15px] font-bold tracking-tight text-[#121619]">
                Technical Service &amp; Support
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-gray-600">
                Expert guidance on part numbers &amp; machine setup
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Centered Categories Section with Circular Hover & Right-to-Left Marquee */}
      <section className="mx-auto max-w-7xl px-4 pt-14">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1A5DA7]/25 bg-[#1A5DA7]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#1A5DA7] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#86bc42]" />
            <span>Curated Industrial Catalog</span>
          </div>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#121619] sm:text-4xl">
            <span className="font-serif font-medium text-gray-700 italic">
              Shop by{" "}
            </span>
            <span className="bg-gradient-to-r from-[#1A5DA7] via-[#2574cc] to-[#86bc42] bg-clip-text font-extrabold text-transparent">
              Category &amp; Brand
            </span>
          </h2>

          <div className="mx-auto mt-2.5 flex items-center justify-center gap-1.5">
            <span className="h-0.5 w-6 rounded-full bg-[#1A5DA7]/30" />
            <span className="h-1 w-16 rounded-full bg-gradient-to-r from-[#1A5DA7] to-[#86bc42]" />
            <span className="h-0.5 w-6 rounded-full bg-[#86bc42]/40" />
          </div>

          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-600">
            Find exact machines and genuine spare parts for your production line
          </p>

          <div className="mt-4">
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] px-5 py-2 text-xs font-bold text-white shadow-md shadow-[#1A5DA7]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span>View All Categories</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Smooth Right-to-Left Marquee of Brand Logo Circles */}
        <div
          className="category-marquee-wrapper relative overflow-hidden py-4"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          }}
        >
          <div className="category-marquee-track">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex shrink-0 items-center gap-6 pr-6"
              >
                {marqueeBrands.map((brand, idx) => (
                  <Link
                    key={`${dupIdx}-${brand.name}-${idx}`}
                    href={brand.href}
                    tabIndex={dupIdx === 1 ? -1 : undefined}
                    aria-label={brand.name}
                    className="group relative flex h-36 w-36 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#1A5DA7]/25 via-gray-200 to-[#86bc42]/35 p-[2.5px] shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-105 hover:from-[#1A5DA7] hover:via-[#4ea1f7] hover:to-[#86bc42] hover:shadow-[0_14px_30px_rgba(26,93,167,0.22)] sm:h-40 sm:w-40"
                  >
                    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#e9c8b6]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={brand.image}
                        alt={brand.name}
                        loading="lazy"
                        className="h-full w-full scale-[1.18] rounded-full object-cover transition-transform duration-300 group-hover:scale-[1.24]"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Featured Section */}
      <section className="mx-auto max-w-7xl px-4 pt-12">
        <div className="mb-6 flex items-center justify-between rounded-2xl border border-gray-200/80 bg-white px-5 py-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
          <div className="flex items-center gap-2.5">
            <span className="h-5 w-1.5 rounded-full bg-gradient-to-b from-[#1A5DA7] to-[#86bc42]" />
            <h2 className="text-lg font-extrabold tracking-tight text-[#121619] sm:text-xl">
              Top Featured
            </h2>
          </div>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#1A5DA7]/30 bg-white px-4 py-1.5 text-xs font-bold text-[#1A5DA7] transition-all hover:border-[#86bc42] hover:bg-[#1A5DA7] hover:text-white"
          >
            <span>See All</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Mid-page Industrial Banner */}
      <section className="mx-auto max-w-7xl px-4 pt-12">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-gradient-to-r from-[#121619] via-[#171d22] to-[#192014] px-6 py-8 text-white shadow-lg sm:flex-row sm:items-center sm:px-10">
          <div className="flex items-start gap-4">
            <div className="hidden rounded-xl bg-[#86bc42]/20 p-3 text-[#86bc42] sm:block">
              <PackageCheck className="h-8 w-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold">
                Bulk Spare Parts &amp; Factory Machine Setup?
              </h3>
              <p className="mt-1 text-sm text-gray-300">
                Send us your part number list or machine requirement for custom
                RMG wholesale pricing.
              </p>
            </div>
          </div>
          <Link
            href="/page/contact-us"
            className="shrink-0 rounded-xl bg-[#86bc42] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#6fa031]"
          >
            Get Factory Quote
          </Link>
        </div>
      </section>

      {/* Side-by-Side Machinery Posters Before Latest Section */}
      <section className="mx-auto max-w-7xl px-4 pt-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Link
            href="/blog/cnding-oval-printing-machine-suppliers-in-bangladesh"
            className="group overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1A5DA7]/50 hover:shadow-[0_12px_28px_rgba(26,93,167,0.12)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/posters/cnding-oval-printing.png"
              alt="Cnding Full-Servo Oval Printing Machine"
              loading="lazy"
              className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </Link>

          <Link
            href="/blog/efatech-machine-now-available-in-bangladesh"
            className="group overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#86bc42]/60 hover:shadow-[0_12px_28px_rgba(134,188,66,0.14)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/posters/efatech-automation.jpg"
              alt="EFATECH Sewing Automation Systems"
              loading="lazy"
              className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </Link>
        </div>
      </section>

      {/* Latest Arrivals Section */}
      <section className="mx-auto max-w-7xl px-4 pt-12">
        <div className="mb-6 flex items-center justify-between rounded-2xl border border-gray-200/80 bg-white px-5 py-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
          <div className="flex items-center gap-2.5">
            <span className="h-5 w-1.5 rounded-full bg-gradient-to-b from-[#1A5DA7] to-[#86bc42]" />
            <h2 className="text-lg font-extrabold tracking-tight text-[#121619] sm:text-xl">
              Latest
            </h2>
          </div>
          <Link
            href="/shop?orderBy=date"
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#1A5DA7]/30 bg-white px-4 py-1.5 text-xs font-bold text-[#1A5DA7] transition-all hover:border-[#86bc42] hover:bg-[#1A5DA7] hover:text-white"
          >
            <span>See All</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {latestData.products.map((product) => (
            <ProductCard key={`lat-${product.id}`} product={product} />
          ))}
        </div>
      </section>

      {/* Brands Strip */}
      <section className="mx-auto max-w-7xl px-4 pt-14">
        <div className="rounded-2xl border border-gray-200 bg-white px-6 py-8">
          <p className="mb-6 text-center text-xs font-bold tracking-widest text-gray-400 uppercase">
            Brands We Supply
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {SUPPLY_BRAND_LOGOS.map((brand) => (
              <Link
                key={brand.name}
                href={brand.href}
                aria-label={brand.name}
                className="flex h-20 items-center justify-center rounded-xl border border-gray-100 bg-white px-4 py-3 transition-all hover:border-[#86bc42] hover:bg-[#f7f9f5] hover:shadow-sm"
              >
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="h-12 w-full object-contain"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blog Posts (3-Column Grid) */}
      {blogPosts.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-14">
          <div className="relative mb-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1A5DA7]/25 bg-[#1A5DA7]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#1A5DA7] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#86bc42]" />
              <span>Machinery News &amp; Updates</span>
            </div>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#121619] sm:text-3xl">
              <span className="font-extrabold text-[#121619]">Latest </span>
              <span className="bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] bg-clip-text font-extrabold text-transparent">
                Blog Posts
              </span>
            </h2>

            <div className="mx-auto mt-2.5 flex items-center justify-center gap-1.5">
              <span className="h-0.5 w-6 rounded-full bg-[#1A5DA7]/30" />
              <span className="h-1 w-14 rounded-full bg-gradient-to-r from-[#1A5DA7] to-[#86bc42]" />
              <span className="h-0.5 w-6 rounded-full bg-[#86bc42]/40" />
            </div>

            <div className="mt-4 md:mt-0 md:absolute md:right-0 md:bottom-0">
              <Link
                href="/blog"
                className="group inline-flex items-center gap-1.5 rounded-full border border-[#1A5DA7]/30 bg-white px-4 py-2 text-xs font-bold text-[#1A5DA7] shadow-xs transition-all hover:border-[#86bc42] hover:bg-gradient-to-r hover:from-[#1A5DA7] hover:to-[#86bc42] hover:text-white"
              >
                <span>Read All Post</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {blogPosts.map((post) => (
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

                {/* Dark Charcoal Title Bar */}
                <Link
                  href={`/blog/${post.slug}`}
                  className="bg-[#23282d] px-5 py-3.5 transition-colors group-hover:bg-[#1a2024]"
                >
                  <h3 className="line-clamp-2 min-h-[2.75rem] text-sm leading-snug font-bold text-white transition-colors group-hover:text-[#b5e877]">
                    {post.title}
                  </h3>
                </Link>

                {/* Meta & Excerpt */}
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
        </section>
      )}
    </div>
  );
}
