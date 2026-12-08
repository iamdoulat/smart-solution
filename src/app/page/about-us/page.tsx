import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Smart Solution Bangladesh — trusted supplier of industrial sewing machines and genuine OEM spare parts for RMG factories across Bangladesh.",
  alternates: { canonical: "/page/about-us" },
  openGraph: {
    type: "website",
    url: "https://smartsolution-bd.com/page/about-us",
    title: "About Us",
    description:
      "Learn about Smart Solution Bangladesh — trusted supplier of industrial sewing machines and genuine OEM spare parts for RMG factories.",
  },
};
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronRight,
  MapPin,
  PhoneCall,
  Quote,
  ShieldCheck,
  Target,
  Truck,
} from "lucide-react";
import { getWPPageBySlug } from "@/lib/wordpress";

const RMG_REGIONS = [
  "Dhaka",
  "Savar",
  "Gazipur",
  "Narayanganj",
  "Uttara EPZ",
  "Comilla EPZ",
  "Chattogram",
];

const SUPPLY_BRANDS = [
  "YAMATO",
  "JUKI",
  "MERROW",
  "HASHIMA",
  "EFATECH",
  "VIBEMAC",
  "GBOS LASER",
  "RACING",
  "SIRUBA",
  "EASTMAN",
  "NAOMOTO",
  "HO-HSING",
  "MKJ",
  "WEISHI",
  "NISHO",
  "SICAMA",
];

export default async function AboutUsPage() {
  // Ensure live WP page cache stays warm
  await getWPPageBySlug("about-us");

  return (
    <div className="pb-16">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-6">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500">
          <Link href="/" className="hover:text-[#1A5DA7]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-gray-800">About Us</span>
        </nav>
      </div>

      {/* Hero Banner */}
      <section className="mx-auto mt-4 max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-3xl bg-[#121619] px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#86bc42]/20 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#1A5DA7]/25 blur-[100px]"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#86bc42]/40 bg-[#86bc42]/15 px-3.5 py-1 text-xs font-bold text-[#b5e877]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Founded July 1, 2012 &bull; Quality First, Service Forever</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                About{" "}
                <span className="bg-gradient-to-r from-[#5fa4ef] via-[#86bc42] to-[#b5e877] bg-clip-text text-transparent">
                  Smart Solution
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
                A trusted one-stop industrial sewing machine and genuine OEM
                spare parts supplier serving Bangladesh&apos;s RMG and garment
                manufacturing sector since 2012.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] px-6 py-3 text-xs font-bold text-white shadow-md hover:opacity-95 sm:text-sm"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/page/contact-us"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-xs font-semibold text-white hover:border-[#86bc42] hover:bg-white/10 sm:text-sm"
                >
                  <span>Contact Our Team</span>
                </Link>
              </div>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center backdrop-blur-sm">
                <div className="text-2xl font-extrabold text-[#9be04a]">
                  2012
                </div>
                <div className="mt-1 text-xs text-gray-300">
                  Established in Dhaka
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center backdrop-blur-sm">
                <div className="text-2xl font-extrabold text-[#68b5ff]">
                  100%
                </div>
                <div className="mt-1 text-xs text-gray-300">
                  Genuine OEM Parts
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center backdrop-blur-sm">
                <div className="text-2xl font-extrabold text-[#68b5ff]">
                  16+
                </div>
                <div className="mt-1 text-xs text-gray-300">
                  Global Machine Brands
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center backdrop-blur-sm">
                <div className="text-2xl font-extrabold text-[#9be04a]">
                  7+
                </div>
                <div className="mt-1 text-xs text-gray-300">
                  EPZ &amp; RMG Hubs
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Who Are We + Founder Card + Mission */}
      <section className="mx-auto mt-10 max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Who Are We */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-xs sm:p-8">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="h-6 w-1.5 rounded-full bg-gradient-to-b from-[#1A5DA7] to-[#86bc42]" />
                <h2 className="text-xl font-extrabold text-[#121619] sm:text-2xl">
                  Who are We?
                </h2>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-gray-600 sm:text-[15px]">
                <p>
                  <strong className="text-[#121619]">Smart Solution</strong> is
                  a one-stop service company founded on{" "}
                  <strong className="text-[#121619]">1st July 2012</strong> by{" "}
                  <strong className="text-[#1A5DA7]">
                    Mohammed Swaif Ullah
                  </strong>
                  , guided by the vision of{" "}
                  <em>&ldquo;Quality First, Service Forever.&rdquo;</em>
                </p>
                <p>
                  Since July 2012, the firm has progressively grown to become
                  one of the most trusted suppliers in Bangladesh for RMG
                  capital machinery and genuine industrial spare parts, serving
                  major garment manufacturing hubs across{" "}
                  <strong className="text-gray-800">
                    Dhaka, Savar, Gazipur, Narayanganj, Uttara EPZ, Comilla EPZ,
                    and Chattogram
                  </strong>
                  .
                </p>
                <p>
                  We strongly advocate continuous research, precision sourcing,
                  and dependable after-sales support so our RMG partners can
                  rely on Smart Solution for uninterrupted production lines.
                </p>
              </div>
            </div>

            {/* Our Mission */}
            <div className="rounded-2xl border border-[#1A5DA7]/20 bg-gradient-to-br from-[#f5f8fc] to-[#f7faf4] p-6 shadow-xs sm:p-8">
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1A5DA7] to-[#86bc42] text-white">
                  <Target className="h-4.5 w-4.5" />
                </div>
                <h2 className="text-xl font-extrabold text-[#121619]">
                  Our Mission
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 sm:text-[15px]">
                How many times has it happened that critical spare parts for
                your industrial machines are unavailable at local dealers, or
                overpriced? Our mission is to eliminate factory downtime by
                delivering the most reliable, authentic OEM spare parts and
                industrial machinery directly to your doorstep at fair,
                transparent BDT pricing.
              </p>
            </div>
          </div>

          {/* Right Sidebar: Founder Card & Regional Coverage */}
          <div className="space-y-6 lg:col-span-5">
            {/* Founder / CEO Card */}
            <div className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-gradient-to-tr from-[#1A5DA7] via-[#5fa4ef] to-[#86bc42] p-[2.5px] shadow-md">
                  <div className="rounded-full bg-white p-[2px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/founder-ceo-avatar.jpg"
                      alt="Mohammed Swaif Ullah - Founder / CEO"
                      className="h-16 w-16 rounded-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#121619] italic">
                    Mohammed Swaif Ullah
                  </h3>
                  <div className="text-xs font-extrabold tracking-wider text-[#5d8b24] uppercase">
                    Founder / CEO
                  </div>
                  <div className="mt-0.5 text-xs text-gray-500">
                    Smart Solution Bangladesh
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-gray-100 bg-gray-50 p-4">
                <Quote className="mb-1.5 h-4 w-4 text-[#86bc42]" />
                <p className="text-xs leading-relaxed text-gray-600 sm:text-sm">
                  We are able to supply all kinds of sewing machines and
                  original spare parts including YAMATO, JUKI, MERROW, HASHIMA,
                  EFATECH, VIBEMAC, GBOS LASER, RACING, SIRUBA, EASTMAN, and
                  NAOMOTO whenever your factory requires.
                </p>
              </div>
            </div>

            {/* Regional Distribution Hubs */}
            <div className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-xs">
              <div className="mb-3 flex items-center gap-2">
                <Truck className="h-4.5 w-4.5 text-[#1A5DA7]" />
                <h3 className="text-sm font-extrabold tracking-wide text-[#121619] uppercase">
                  Regional RMG Coverage
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {RMG_REGIONS.map((region) => (
                  <span
                    key={region}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold text-gray-700"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#86bc42]" />
                    {region}
                  </span>
                ))}
              </div>
            </div>

            {/* Head Office Card */}
            <div className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-xs">
              <div className="mb-3 flex items-center gap-2">
                <Building2 className="h-4.5 w-4.5 text-[#86bc42]" />
                <h3 className="text-sm font-extrabold tracking-wide text-[#121619] uppercase">
                  Dhaka Office &amp; Warehouse
                </h3>
              </div>
              <div className="space-y-2 text-xs text-gray-600">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1A5DA7]" />
                  <span>
                    Living Crystal, House#50/A, 1st Floor, B-1, Road-10,
                    Sector-10, Uttara Model Town, Dhaka-1230
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <PhoneCall className="h-4 w-4 shrink-0 text-[#86bc42]" />
                  <a
                    href="tel:+8809696046320"
                    className="font-bold text-[#1A5DA7] hover:underline"
                  >
                    +880-9696-046320
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands We Supply */}
      <section className="mx-auto mt-10 max-w-7xl px-4">
        <div className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-xs sm:p-8">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-[#1A5DA7]" />
              <h2 className="text-lg font-extrabold text-[#121619]">
                Brands &amp; Equipment We Supply
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-bold text-[#1A5DA7] hover:text-[#86bc42]"
            >
              Browse Catalog &rarr;
            </Link>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {SUPPLY_BRANDS.map((brand) => (
              <Link
                key={brand}
                href={`/shop?search=${encodeURIComponent(brand)}`}
                className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-extrabold tracking-wider text-gray-700 transition-colors hover:border-[#86bc42] hover:bg-[#86bc42]/10 hover:text-[#5d8b24]"
              >
                {brand}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
