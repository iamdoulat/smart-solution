import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Service & Technical Support",
  description:
    "Expert technical support, machine setup, installation, and genuine spare part matching for industrial sewing machines in Bangladesh.",
  alternates: { canonical: "/page/service-support" },
  openGraph: {
    type: "website",
    url: "https://smartsolution-bd.com/page/service-support",
    title: "Service & Technical Support",
    description:
      "Expert technical support, machine setup, installation, and genuine spare part matching in Bangladesh.",
  },
};
import {
  ChevronRight,
  Headphones,
  Mail,
  MapPin,
  PhoneCall,
  RefreshCw,
  Settings,
  ShieldCheck,
  UserCheck,
  Wrench,
} from "lucide-react";
import { getLiveWPPageBySlug } from "@/lib/wordpress";
import { ServiceSupportForm } from "@/components/ServiceSupportForm";

interface SupportContact {
  name: string;
  role: string;
  phone: string;
  email: string;
}

interface SupportTeam {
  region: string;
  accent: string;
  contacts: SupportContact[];
}

const FALLBACK_TEAMS: SupportTeam[] = [
  {
    region: "Dhaka Area",
    accent: "from-[#1A5DA7] to-[#2574cc]",
    contacts: [
      {
        name: "Mr. Sobuz",
        role: "Manager Technical",
        phone: "+880 1916-236410",
        email: "sobuz@smartsolution-bd.com",
      },
    ],
  },
  {
    region: "Narayanganj Area",
    accent: "from-[#86bc42] to-[#6fa031]",
    contacts: [
      {
        name: "Mr. Anowar Hossain",
        role: "Asst. Manager Technical",
        phone: "01777798981",
        email: "service@smartsolution-bd.com",
      },
    ],
  },
  {
    region: "Chittagong Area",
    accent: "from-[#1A5DA7] to-[#86bc42]",
    contacts: [
      {
        name: "Mr. Mahmudul Hasan Shohel",
        role: "Manager Technical",
        phone: "+880 1688-258275",
        email: "ctg@smartsolution-bd.com",
      },
    ],
  },
];

const ACCENTS = [
  "from-[#1A5DA7] to-[#2574cc]",
  "from-[#86bc42] to-[#6fa031]",
  "from-[#1A5DA7] to-[#86bc42]",
];

function parseSupportPage(html: string): {
  intro: string;
  teams: SupportTeam[];
} {
  const defaultIntro =
    "Smart Solution’s technical support department is made up of a dedicated staff of professionals with years of experience troubleshooting and servicing all mechanical and electrical related aspects of the Sewing, Finishing and cutting systems. Smart Solution believes that service doesn’t end at delivery and that support and dependability are key components to building strong relationships and adding customer value.";

  if (!html) return { intro: defaultIntro, teams: FALLBACK_TEAMS };

  const introMatch = html.match(
    /Expert Technicians<\/strong><\/h2>\s*<p>([\s\S]*?)<\/p>/i
  );
  const intro = introMatch
    ? introMatch[1].replace(/<[^>]+>/g, "").trim()
    : defaultIntro;

  const teams: SupportTeam[] = [];
  const sectionRegex =
    /<h2[^>]*>(?:<strong>)?Technical Support\s*\(([^)]+)\)(?:<\/strong>)?<\/h2>\s*([\s\S]*?)(?=<h2|RETURN FORM|$)/gi;

  let match: RegExpExecArray | null;
  while ((match = sectionRegex.exec(html)) !== null) {
    const region = match[1].trim();
    const blockText = match[2]
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n")
      .replace(/<[^>]+>/g, "")
      .trim();

    const lines = blockText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    const contacts: SupportContact[] = [];
    let current: Partial<SupportContact> = {};

    for (const line of lines) {
      if (line.toLowerCase().startsWith("mobile:")) {
        current.phone = line.replace(/^mobile:\s*/i, "").trim();
      } else if (line.toLowerCase().startsWith("email:")) {
        current.email = line.replace(/^email:\s*/i, "").trim();
        if (current.name && current.phone && current.email) {
          contacts.push({
            name: current.name,
            role: current.role || "Technical Support",
            phone: current.phone,
            email: current.email,
          });
          current = {};
        }
      } else {
        const nameRole = line.match(/^(.*?)\s*\(([^)]+)\)$/);
        if (nameRole) {
          current.name = nameRole[1].trim();
          current.role = nameRole[2].trim();
        } else if (!current.name) {
          current.name = line;
        }
      }
    }

    if (contacts.length > 0) {
      teams.push({
        region,
        accent: ACCENTS[teams.length % ACCENTS.length],
        contacts,
      });
    }
  }

  return {
    intro: intro || defaultIntro,
    teams: teams.length > 0 ? teams : FALLBACK_TEAMS,
  };
}

function formatTelHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return `tel:${digits}`;
  if (digits.startsWith("0")) return `tel:+88${digits}`;
  return `tel:${digits}`;
}

async function ServiceSupportTeamsSection() {
  const wpPage = await getLiveWPPageBySlug("service-support");
  const { intro, teams } = parseSupportPage(wpPage?.content || "");

  return (
    <>
      {/* Hero Banner */}
      <section className="mx-auto mt-4 max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-3xl bg-[#121619] px-6 py-10 text-white shadow-xl sm:px-12 sm:py-14">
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
              <Wrench className="h-3.5 w-3.5" />
              <span>Expert Technicians &amp; After-Sales Care</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Service &amp;{" "}
              <span className="bg-gradient-to-r from-[#5fa4ef] to-[#86bc42] bg-clip-text text-transparent">
                Technical Support
              </span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
              {intro}
            </p>
          </div>
        </div>
      </section>

      {/* Regional Technical Support Cards (Synced Live from WordPress) */}
      <section className="mx-auto mt-10 max-w-7xl px-4">
        <div className="mb-6 flex items-center gap-2.5">
          <span className="h-6 w-1.5 rounded-full bg-gradient-to-b from-[#1A5DA7] to-[#86bc42]" />
          <div>
            <h2 className="text-xl font-extrabold text-[#121619]">
              Regional Technical Support Teams
            </h2>
            <p className="text-xs text-gray-500">
              Direct contact with our engineering managers across Bangladesh
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {teams.map((team) => (
            <div
              key={team.region}
              className="flex flex-col overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-xs"
            >
              <div
                className={`bg-gradient-to-r ${team.accent} px-5 py-3.5 text-white`}
              >
                <div className="flex items-center gap-2 text-sm font-extrabold">
                  <MapPin className="h-4 w-4" />
                  <span>Technical Support ({team.region})</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col divide-y divide-gray-100 p-5">
                {team.contacts.map((person) => (
                  <div
                    key={person.email + person.phone}
                    className="py-3 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-center gap-2">
                      <UserCheck className="h-4 w-4 shrink-0 text-[#86bc42]" />
                      <h3 className="text-sm font-bold text-[#121619]">
                        {person.name}
                      </h3>
                    </div>
                    <p className="mt-0.5 pl-6 text-xs font-medium text-gray-500">
                      {person.role}
                    </p>
                    <div className="mt-2.5 space-y-1.5 pl-6 text-xs">
                      <a
                        href={formatTelHref(person.phone)}
                        className="flex items-center gap-1.5 font-bold text-[#1A5DA7] hover:underline"
                      >
                        <PhoneCall className="h-3.5 w-3.5 text-[#86bc42]" />
                        <span>{person.phone}</span>
                      </a>
                      <a
                        href={`mailto:${person.email}`}
                        className="flex items-center gap-1.5 font-medium text-gray-600 hover:text-[#1A5DA7] hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#1A5DA7]" />
                        <span>{person.email}</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default function ServiceSupportPage() {
  return (
    <div className="pb-16">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-6">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500">
          <Link href="/" className="hover:text-[#1A5DA7]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-gray-800">
            Service &amp; Support
          </span>
        </nav>
      </div>

      <Suspense
        fallback={
          <div className="mx-auto mt-4 max-w-7xl px-4">
            <div className="h-64 animate-pulse rounded-3xl bg-gray-200" />
          </div>
        }
      >
        <ServiceSupportTeamsSection />
      </Suspense>

      {/* Return Form + Service Commitments */}
      <section className="mx-auto mt-10 max-w-7xl px-4">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Return & Service Form */}
          <div className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <div className="mb-5 flex items-center gap-2.5 border-b border-gray-100 pb-4">
              <span className="h-6 w-1.5 rounded-full bg-gradient-to-b from-[#1A5DA7] to-[#86bc42]" />
              <div>
                <h2 className="text-xl font-extrabold text-[#121619]">
                  Return &amp; Service Request Form
                </h2>
                <p className="text-xs text-gray-500">
                  Fill in the details below for part returns, warranty claims,
                  or technician visits.
                </p>
              </div>
            </div>

            <ServiceSupportForm />
          </div>

          {/* Right Sidebar: Service Capabilities */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-gray-200/90 bg-white p-6 shadow-xs">
              <h2 className="border-b border-gray-100 pb-3 text-sm font-extrabold tracking-wide text-[#121619] uppercase">
                What We Service
              </h2>
              <ul className="mt-4 space-y-4 text-xs">
                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1A5DA7]/10 text-[#1A5DA7]">
                    <Settings className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">
                      Sewing, Finishing &amp; Cutting Systems
                    </div>
                    <p className="mt-0.5 text-gray-500">
                      Mechanical &amp; electrical troubleshooting for JUKI,
                      YAMATO, Hashima, Eastman, and Efatech equipment.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#86bc42]/15 text-[#5d8b24]">
                    <RefreshCw className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">
                      Fast Part Replacement
                    </div>
                    <p className="mt-0.5 text-gray-500">
                      Hassle-free replacement for mismatched or defective parts
                      under our{" "}
                      <Link
                        href="/page/return-policy"
                        className="font-semibold text-[#1A5DA7] hover:underline"
                      >
                        Return Policy
                      </Link>
                      .
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1A5DA7]/10 text-[#1A5DA7]">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">
                      Post-Delivery Support
                    </div>
                    <p className="mt-0.5 text-gray-500">
                      On-call engineering guidance and factory line setup
                      assistance across Bangladesh.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#1A5DA7]/20 bg-gradient-to-br from-[#f5f8fc] to-[#f7faf4] p-6 shadow-xs">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#121619]">
                <Headphones className="h-4.5 w-4.5 text-[#1A5DA7]" />
                <span>Need Urgent Assistance?</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
                Call our central hotline or message our support team directly on
                WhatsApp.
              </p>
              <div className="mt-4 space-y-2">
                <a
                  href="tel:+8809696046320"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#1A5DA7]/25 bg-white px-4 py-2.5 text-xs font-extrabold text-[#1A5DA7] hover:bg-[#1A5DA7] hover:text-white"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>+880-9696-046320</span>
                </a>
                <a
                  href="https://wa.me/8801777798986"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1eb857]"
                >
                  <span>WhatsApp Support (+880 177 779 8986)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
