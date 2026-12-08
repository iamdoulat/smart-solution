import Link from "next/link";
import {
  ArrowLeft,
  Cog,
  Headphones,
  Home,
  Search,
  ShoppingBag,
  Truck,
} from "lucide-react";

const QUICK_LINKS = [
  { label: "JUKI Machines & Parts", href: "/shop?search=JUKI" },
  { label: "YAMATO Spare Parts", href: "/shop?search=YAMATO" },
  { label: "EFATECH Automation", href: "/shop?search=EFATECH" },
  { label: "Servo Motors", href: "/shop?search=Servo" },
  { label: "Track Order", href: "/order-tracking" },
  { label: "Service & Support", href: "/page/service-support" },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-[#f8faf7] py-16 sm:py-24">
      {/* Subtle industrial grid accent */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#1a5da712_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="relative mx-auto max-w-3xl px-4 text-center">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#86bc42]/30 bg-[#86bc42]/10 px-4 py-1.5 text-xs font-bold tracking-wider text-[#5d8a28] uppercase">
          <Cog className="h-3.5 w-3.5 animate-spin [animation-duration:8s]" />
          <span>Smart Solution Bangladesh</span>
        </div>

        {/* 404 Display */}
        <div className="relative mx-auto mb-4 flex items-center justify-center">
          <span className="bg-gradient-to-r from-[#1a5da7] via-[#121619] to-[#86bc42] bg-clip-text text-7xl font-black tracking-tight text-transparent sm:text-9xl">
            404
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-[#121619] sm:text-3xl">
          Page or Spare Part Not Found
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base">
          The page, machine, or part number you are looking for may have been moved,
          updated, or is no longer available. Use the catalog or quick links below
          to find what your production line needs.
        </p>

        {/* Primary Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1a5da7] to-[#144985] px-5 py-3 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-xl bg-[#86bc42] px-5 py-3 text-sm font-bold text-[#0f1316] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#77ab36] hover:shadow-lg"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Browse All Products</span>
          </Link>

          <Link
            href="/page/contact-us"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-bold text-gray-700 transition-colors hover:border-[#1a5da7] hover:text-[#1a5da7]"
          >
            <Headphones className="h-4 w-4" />
            <span>Contact Support</span>
          </Link>
        </div>

        {/* Quick Catalog Links */}
        <div className="mt-12 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-center gap-2 text-xs font-bold tracking-wider text-gray-400 uppercase">
            <Search className="h-3.5 w-3.5 text-[#86bc42]" />
            <span>Popular Machines &amp; Support Links</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg border border-gray-200 bg-[#f8faf7] px-3.5 py-2 text-xs font-semibold text-gray-700 transition-colors hover:border-[#86bc42] hover:bg-[#86bc42]/10 hover:text-[#121619]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 border-t border-gray-100 pt-4 text-xs text-gray-500">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-[#86bc42]" />
              Same-day dispatch in Dhaka &amp; Gazipur
            </span>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1 font-semibold text-[#1a5da7] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return to Shop
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
