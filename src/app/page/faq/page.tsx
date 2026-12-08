"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  PhoneCall,
} from "lucide-react";

const FAQS = [
  {
    q: "What brands of sewing machines and spare parts does Smart Solution supply?",
    a: "We supply genuine machines and OEM spare parts for JUKI, YAMATO, Efatech, Hashima, Racing, Eastman, Merrow, Supreme, Siruba, Naomoto, Jam International, Ho-Hsing, and other leading industrial garment machinery brands.",
  },
  {
    q: "How can I find the exact spare part or SKU for my machine?",
    a: "Use the live search bar at the top of our site to search by part number (e.g., 3100516, F0106035), machine model (e.g., DDL-8700), or brand. If you are unsure of the part number, message us on WhatsApp at +880 177 779 8986 with a photo or model number.",
  },
  {
    q: "Do you deliver across Bangladesh outside Dhaka?",
    a: "Yes. We dispatch orders daily from our Uttara, Dhaka warehouse to Savar, Gazipur, Narayanganj, Uttara EPZ, Comilla EPZ, Chattogram, and all major RMG zones across Bangladesh (typically 24–48 hours inside Dhaka and 2–4 days nationwide).",
  },
  {
    q: "How do I request a bulk factory or RMG wholesale quotation?",
    a: "Visit our Contact Us page or send your part-number list / machine requirement directly to info@smartsolution-bd.com or WhatsApp +880 177 779 8986 for wholesale BDT pricing.",
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept Cash on Delivery, Bank Transfer, and Corporate Cheque for verified factory/RMG buyers.",
  },
  {
    q: "What is your return or replacement policy if a part is mismatched?",
    a: "Unused spare parts in original condition can be returned or exchanged within 7 days. You can submit a request anytime on our Service & Support page or review our full Return Policy.",
  },
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="pb-16">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-6">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500">
          <Link href="/" className="hover:text-[#1A5DA7]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-gray-800">FAQ</span>
        </nav>
      </div>

      {/* Hero Banner */}
      <section className="mx-auto mt-4 max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-3xl bg-[#121619] px-6 py-10 text-center text-white shadow-xl sm:px-12 sm:py-12">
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
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Frequently Asked Questions</span>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              How Can We{" "}
              <span className="bg-gradient-to-r from-[#5fa4ef] to-[#86bc42] bg-clip-text text-transparent">
                Help You?
              </span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
              Quick answers about ordering industrial sewing machines, genuine
              OEM spare parts, RMG delivery timelines, and technical support.
            </p>
          </div>
        </div>
      </section>

      {/* Accordion + Quick Support */}
      <section className="mx-auto mt-8 max-w-7xl px-4">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* FAQ Accordions */}
          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border bg-white transition-all ${
                    isOpen
                      ? "border-[#86bc42] shadow-sm"
                      : "border-gray-200/90 hover:border-[#1A5DA7]/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-bold text-[#121619] sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#1A5DA7] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#86bc42]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-gray-100 bg-gray-50/60 px-5 py-4 text-sm leading-relaxed text-gray-600">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-[#1A5DA7]/20 bg-gradient-to-br from-[#f5f8fc] to-[#f7faf4] p-6 shadow-xs">
              <h2 className="text-base font-extrabold text-[#121619]">
                Still Have Questions?
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
                Our Dhaka engineering &amp; sales desk is ready to assist with
                part numbers, machine demos, and bulk orders.
              </p>
              <div className="mt-4 space-y-2.5">
                <a
                  href="tel:+8809696046320"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#1A5DA7]/25 bg-white px-4 py-2.5 text-xs font-extrabold text-[#1A5DA7] hover:bg-[#1A5DA7] hover:text-white"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>Call +880-9696-046320</span>
                </a>
                <a
                  href="https://wa.me/8801777798986"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1eb857]"
                >
                  <span>WhatsApp Support</span>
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
