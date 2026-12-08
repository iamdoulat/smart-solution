"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  Headphones,
  Mail,
  MapPin,
  PhoneCall,
  Send,
  ShieldCheck,
} from "lucide-react";

const TOPICS = [
  "Spare Parts Quotation",
  "Industrial Sewing Machine Inquiry",
  "Bulk RMG Factory Order",
  "Technical Support & Machine Setup",
  "Order Status & Delivery",
];

export default function ContactUsPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    topic: TOPICS[0],
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const whatsappDirectUrl = `https://wa.me/8801777798986?text=${encodeURIComponent(
    form.name
      ? `Hello Smart Solution, I am ${form.name} (${form.topic}). ${form.message}`
      : "Hello Smart Solution, I would like to inquire about sewing machines / spare parts."
  )}`;

  return (
    <div className="pb-16">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-6">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500">
          <Link href="/" className="hover:text-[#1A5DA7]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-gray-800">Contact Us</span>
        </nav>
      </div>

      {/* Header Banner */}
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
              <Headphones className="h-3.5 w-3.5" />
              <span>Customer Care &amp; RMG Support</span>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Get In{" "}
              <span className="bg-gradient-to-r from-[#5fa4ef] to-[#86bc42] bg-clip-text text-transparent">
                Touch
              </span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
              Have questions about machine specifications, genuine spare part
              numbers, an existing order, or bulk RMG factory quotations? Our
              Dhaka team is standing by to assist you.
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Content */}
      <section className="mx-auto mt-8 max-w-7xl px-4">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: Send us a Message Form */}
          <div className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <div className="mb-6 flex items-center gap-2.5 border-b border-gray-100 pb-4">
              <span className="h-6 w-1.5 rounded-full bg-gradient-to-b from-[#1A5DA7] to-[#86bc42]" />
              <h2 className="text-xl font-extrabold text-[#121619]">
                Send us a Message
              </h2>
            </div>

            {submitted ? (
              <div className="rounded-2xl border border-[#86bc42]/40 bg-[#f7faf4] p-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#86bc42]/20 text-[#5d8b24]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-[#121619]">
                  Thank You, {form.name}!
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Your inquiry about <strong>{form.topic}</strong> is ready. For
                  the fastest response, you can also send it directly to our
                  WhatsApp desk or call +880-9696-046320.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1eb857]"
                  >
                    Send via WhatsApp Now
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: "",
                        email: "",
                        phone: "",
                        topic: TOPICS[0],
                        message: "",
                      });
                    }}
                    className="rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-50"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-gray-700">
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-gray-700">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@factory.com"
                      className="w-full rounded-xl border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-gray-700">
                      Contact / Phone Number
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+880 1XXX-XXXXXX"
                      className="w-full rounded-xl border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-gray-700">
                      Inquiry Topic <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={form.topic}
                      onChange={(e) =>
                        setForm({ ...form, topic: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="block text-xs font-bold text-gray-700">
                      Your Message <span className="text-red-500">*</span>
                    </label>
                    <span className="text-[11px] text-gray-400">
                      {form.message.length} chars
                    </span>
                  </div>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Share machine model, part numbers / SKUs, or quantity required..."
                    className="w-full rounded-xl border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] px-6 py-3 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-95"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/15 px-5 py-3 text-sm font-bold text-[#168e43] transition-colors hover:bg-[#25D366] hover:text-white"
                  >
                    <span>WhatsApp Chat</span>
                  </a>
                </div>

                <p className="pt-1 text-[11px] text-gray-500">
                  Your privacy is protected. Inquiries are kept confidential and
                  never shared with third parties.
                </p>
              </form>
            )}
          </div>

          {/* Right: Direct Contact, Map & Assurance */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-xs">
              <h2 className="border-b border-gray-100 pb-3 text-sm font-extrabold tracking-wide text-[#121619] uppercase">
                Reach Us Directly
              </h2>

              <ul className="mt-4 space-y-4 text-xs">
                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1A5DA7]/10 text-[#1A5DA7]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">
                      Head Office &amp; Warehouse
                    </div>
                    <p className="mt-0.5 leading-relaxed text-gray-600">
                      Living Crystal, House#50/A, 1st Floor, B-1, Road-10,
                      Sector-10, Uttara Model Town, Dhaka-1230
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#86bc42]/15 text-[#5d8b24]">
                    <PhoneCall className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">
                      Hotline &amp; WhatsApp
                    </div>
                    <div className="mt-0.5 space-y-0.5">
                      <a
                        href="tel:+8809696046320"
                        className="block font-bold text-[#1A5DA7] hover:underline"
                      >
                        +880-9696-046320
                      </a>
                      <a
                        href="https://wa.me/8801777798986"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block font-bold text-[#168e43] hover:underline"
                      >
                        WhatsApp: +880 177 779 8986
                      </a>
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1A5DA7]/10 text-[#1A5DA7]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Email</div>
                    <a
                      href="mailto:info@smartsolution-bd.com"
                      className="mt-0.5 block font-semibold text-[#1A5DA7] hover:underline"
                    >
                      info@smartsolution-bd.com
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#86bc42]/15 text-[#5d8b24]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">
                      Business Hours
                    </div>
                    <p className="mt-0.5 text-gray-600">
                      Saturday &ndash; Thursday: 9:30 AM &ndash; 7:00 PM
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Showroom Location Map */}
            <div className="overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-xs">
              <div className="border-b border-gray-100 px-5 py-3">
                <h3 className="text-xs font-extrabold tracking-wide text-[#121619] uppercase">
                  Visit Our Showroom Location
                </h3>
              </div>
              <div className="aspect-[16/9] w-full bg-gray-100">
                <iframe
                  title="Smart Solution Dhaka Location Map"
                  src="https://maps.google.com/maps?q=Sector%2010%20Uttara%20Model%20Town%20Dhaka%201230&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Assurance Mini-Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2.5 rounded-2xl border border-gray-200/90 bg-white p-4 shadow-xs">
                <Award className="h-5 w-5 shrink-0 text-[#1A5DA7]" />
                <div className="text-xs">
                  <div className="font-bold text-[#121619]">
                    Official Quality
                  </div>
                  <div className="text-gray-500">Direct OEM coverage</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-gray-200/90 bg-white p-4 shadow-xs">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#86bc42]" />
                <div className="text-xs">
                  <div className="font-bold text-[#121619]">100% Genuine</div>
                  <div className="text-gray-500">Imported parts</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
