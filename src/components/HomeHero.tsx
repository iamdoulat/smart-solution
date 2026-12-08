import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  PhoneCall,
  Quote,
  ShieldCheck,
} from "lucide-react";
import { SmartSolutionTyping } from "@/components/SmartSolutionTyping";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-[#121619] text-white">
      {/* Architectural Grid & Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#86bc42]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-28 h-96 w-96 rounded-full bg-[#86bc42]/15 blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-7 px-4 py-9 lg:grid-cols-12 lg:gap-9 lg:py-12">
        {/* LEFT SIDE: Stylish Executive Welcome Card */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#1b221e]/95 via-[#181d20]/95 to-[#121619]/95 p-6 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-8">
            {/* Top gradient hairline & ambient inner spotlight */}
            <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-transparent via-[#86bc42] to-transparent" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 left-1/2 h-48 w-80 -translate-x-1/2 rounded-full bg-[#86bc42]/15 blur-3xl"
            />

            <div className="relative">
              {/* Centered Eyebrow */}
              <div className="flex items-center justify-center gap-2 sm:gap-3">
                <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#86bc42]/70 sm:w-12" />
                <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#86bc42]/30 bg-[#86bc42]/10 px-3 py-1 text-center text-[10px] font-bold tracking-[0.16em] whitespace-nowrap text-[#b5e877] uppercase sm:px-3.5 sm:text-[11px] sm:tracking-[0.2em]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#86bc42]" />
                  <span>Smart Solution Bangladesh</span>
                </span>
                <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#86bc42]/70 sm:w-12" />
              </div>

              {/* Centered Stylish Single-Line Heading */}
              <div className="mt-4 text-center">
                <h1 className="flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-2 text-[clamp(1.25rem,2.6vw,2.1rem)] font-semibold tracking-tight text-white sm:flex-nowrap">
                  <span className="font-serif leading-none font-medium whitespace-nowrap text-gray-200 italic">
                    Welcome to
                  </span>
                  <SmartSolutionTyping />
                </h1>
              </div>

              {/* Stylized Quote Frame */}
              <div className="relative mt-6 rounded-2xl border border-white/10 bg-black/25 p-5 shadow-inner sm:p-6">
                <Quote
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-4 h-10 w-10 text-[#86bc42]/10"
                />
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#86bc42]/40 bg-[#86bc42]/15 text-[#9be04a] shadow-sm">
                    <Quote className="h-4 w-4" />
                  </div>
                  <blockquote className="relative z-10 text-sm leading-relaxed font-normal tracking-[0.01em] text-gray-200 sm:text-[15.5px] sm:leading-7">
                    We are able to supply all kinds of sewing machines and
                    original Spare Parts including{" "}
                    <span className="font-bold text-[#c2f086]">YAMATO</span>,{" "}
                    <span className="font-bold text-[#c2f086]">JUKI</span>,
                    INVENTEX CAD/CAM, MERROW, SUPREME, HASHIMA, EFATECH, Jam
                    International, CNDING, GBOS LASER, MKJ, HO-HSING, WEISHI,
                    NISHO, RACING, SIRUBA, EASTMAN, NAOMOTO, SICAMA, GOANG LIH
                    etc whenever you require...
                    <span className="font-semibold text-white">
                      Smart Solution Bangladesh
                    </span>
                  </blockquote>
                </div>

                {/* Executive Signature & Smaller Portrait Inside Quote Box */}
                <div className="relative z-10 mt-4 flex items-center justify-end gap-3 border-t border-white/10 pt-3.5 text-right">
                  <span className="hidden h-px w-8 bg-gradient-to-r from-transparent to-[#86bc42] sm:inline-block" />
                  <div>
                    <div className="font-serif text-sm font-semibold tracking-wide text-white italic sm:text-base">
                      Mohammed Swaif Ullah
                    </div>
                    <div className="text-[10px] font-bold tracking-widest text-[#9be04a] uppercase">
                      Founder / CEO
                    </div>
                  </div>

                  {/* Founder/CEO Portrait with Stylish Multi-Ring Border */}
                  <div className="relative shrink-0">
                    <div className="rounded-full bg-gradient-to-tr from-[#1A5DA7] via-[#5fa4ef] to-[#86bc42] p-[2px] shadow-[0_0_18px_rgba(26,93,167,0.45)]">
                      <div className="rounded-full bg-[#151a1d] p-[1.5px]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/images/founder-ceo-avatar.jpg"
                          alt="Mohammed Swaif Ullah - Founder / CEO, Smart Solution"
                          width={48}
                          height={48}
                          className="block h-11 w-11 rounded-full object-cover object-center sm:h-12 sm:w-12"
                        />
                      </div>
                    </div>
                    <span
                      title="Founder / CEO"
                      className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-[#151a1d] bg-[#86bc42]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Capability Badges */}
            <div className="relative mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-4 text-[11px]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-semibold text-gray-300">
                <Award className="h-3 w-3 text-[#86bc42]" />
                Original OEM Parts
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-semibold text-gray-300">
                Industrial Machinery
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-semibold text-gray-300">
                Nationwide RMG Supply
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Top Badge + Why Factories Choose Smart Solution + Action Buttons */}
        <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
          <div className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#86bc42]/40 bg-[#86bc42]/15 px-4 py-2 text-xs font-semibold text-[#b5e877] backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#86bc42]" />
            <span>
              Trusted RMG &amp; Garment Machinery Partner in Bangladesh
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-md">
            <div>
              <h2 className="text-lg font-bold text-white">
                Why Factories Choose Smart Solution
              </h2>
              <ul className="mt-4 space-y-3.5 text-sm text-gray-300">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#86bc42]" />
                  <span>
                    100% genuine OEM spare parts for JUKI &amp; YAMATO overlock,
                    flatlock, and single-needle machines.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#86bc42]" />
                  <span>
                    Ready stock in Uttara, Dhaka with same-day dispatch for
                    urgent factory breakdowns.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#86bc42]" />
                  <span>
                    Competitive wholesale BDT pricing &amp; corporate credit
                    support for RMG buyers.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#86bc42]" />
                  <span>
                    Expert technical support for machine setup, installation,
                    and exact spare part matching.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-[#86bc42]/25 bg-[#86bc42]/15 px-4 py-3 text-xs">
              <div>
                <div className="font-semibold text-[#b5e877]">
                  Need Urgent Part Sourcing?
                </div>
                <div className="text-gray-300">
                  Call +880-9696-046320 / +880 177 779 8986
                </div>
              </div>
              <a
                href="tel:+8809696046320"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#86bc42] px-3.5 py-2 font-bold text-white transition-colors hover:bg-[#6fa031]"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#86bc42] px-4 py-3 text-center text-xs font-bold text-white shadow-lg shadow-[#86bc42]/25 transition-all hover:bg-[#6fa031] sm:text-sm"
            >
              <span>Browse All Products</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link
              href="/page/contact-us"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-center text-xs font-semibold text-white backdrop-blur-xs transition-all hover:border-[#86bc42] hover:bg-white/10 sm:text-sm"
            >
              <span>Request Bulk Quotation</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
