import Link from "next/link";
import {
  Building2,
  Lock,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto bg-[#121619] text-gray-300">
      {/* Top Gradient Accent Hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#1A5DA7] via-[#86bc42] to-[#1A5DA7]" />

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 lg:grid-cols-12 lg:gap-10">
        {/* Brand, App Badges & Socials */}
        <div className="col-span-2 lg:col-span-4">
          <Link
            href="/"
            className="inline-flex items-center transition-transform hover:scale-[1.01]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/smart-solution-logo.gif"
              alt="Smart Solution - Industrial Sewing Machine and Spare Parts Supplier in Bangladesh"
              width={730}
              height={130}
              className="h-10 w-auto object-contain"
            />
          </Link>

          <p className="mt-4 max-w-sm text-xs leading-relaxed text-gray-400 sm:text-sm">
            Industrial Sewing Machine and Genuine Spare Parts Supplier in
            Bangladesh. Serving RMG factories with JUKI, YAMATO, Efatech,
            Racing, Hashima, and Eastman equipment since 2012.
          </p>

          {/* App Download Badges */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href="https://smartsolution-bd.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 transition-colors hover:border-[#86bc42]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-5 w-5 text-white"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1.01 2.96 1.07.08 2.16-.54 2.83-1.33Z" />
              </svg>
              <div className="text-left leading-tight">
                <div className="text-[9px] text-gray-400">Download on the</div>
                <div className="text-xs font-bold text-white">App Store</div>
              </div>
            </a>

            <a
              href="https://smartsolution-bd.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 transition-colors hover:border-[#86bc42]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-5 w-5 text-[#86bc42]"
              >
                <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.33V3.144c0-.51.22-.988.61-1.33Zm11.24 11.242 2.927 2.927-10.71 6.077 7.783-9.004Zm3.896-2.208 2.297 1.303c.79.448.79 1.25 0 1.698l-2.297 1.303-3.17-3.152 3.17-3.152ZM7.067 1.94l10.71 6.077-2.927 2.927L7.067 1.94Z" />
              </svg>
              <div className="text-left leading-tight">
                <div className="text-[9px] text-gray-400">GET IT ON</div>
                <div className="text-xs font-bold text-white">Google Play</div>
              </div>
            </a>
          </div>

          {/* Social Circles */}
          <div className="mt-5 flex items-center gap-2.5">
            {[
              {
                label: "Facebook",
                href: "https://smartsolution-bd.com/",
                path: "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z",
              },
              {
                label: "LinkedIn",
                href: "https://smartsolution-bd.com/",
                path: "M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z",
              },
              {
                label: "YouTube",
                href: "https://smartsolution-bd.com/",
                path: "M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.2 28.7 28.7 0 0 0 1.93 12a28.7 28.7 0 0 0 .49 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22.07 12a28.7 28.7 0 0 0-.49-4.81ZM9.98 15.05V8.95L15.27 12l-5.29 3.05Z",
              },
            ].map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-gray-300 transition-all hover:border-[#86bc42] hover:bg-[#86bc42] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path d={soc.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Company Links */}
        <div className="lg:col-span-2">
          <h3 className="mb-4 text-xs font-extrabold tracking-wider text-[#9be04a] uppercase">
            Company
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm">
            <li>
              <Link
                href="/page/about-us"
                className="transition-colors hover:text-white"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/page/services"
                className="transition-colors hover:text-white"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                href="/page/return-policy"
                className="transition-colors hover:text-white"
              >
                Return Policy
              </Link>
            </li>
            <li>
              <Link
                href="/page/privacy-policy"
                className="transition-colors hover:text-white"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/page/terms-of-use"
                className="transition-colors hover:text-white"
              >
                Terms of Use
              </Link>
            </li>
            <li>
              <Link
                href="/page/faq"
                className="transition-colors hover:text-white"
              >
                FAQ
              </Link>
            </li>
          </ul>
        </div>

        {/* Support & Categories */}
        <div className="lg:col-span-3">
          <h3 className="mb-4 text-xs font-extrabold tracking-wider text-[#9be04a] uppercase">
            Support &amp; Catalog
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm">
            <li>
              <Link
                href="/page/contact-us"
                className="transition-colors hover:text-white"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link
                href="/page/service-support"
                className="transition-colors hover:text-white"
              >
                Service &amp; Support
              </Link>
            </li>
            <li>
              <Link
                href="/order-tracking"
                className="transition-colors hover:text-white"
              >
                Track Order
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=juki"
                className="transition-colors hover:text-white"
              >
                JUKI Sewing Machines
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=yamato"
                className="transition-colors hover:text-white"
              >
                YAMATO Spare Parts
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=servo-motors"
                className="transition-colors hover:text-white"
              >
                Servo Motors
              </Link>
            </li>
          </ul>
        </div>

        {/* Reach Us */}
        <div className="col-span-2 lg:col-span-3">
          <h3 className="mb-4 text-xs font-extrabold tracking-wider text-[#9be04a] uppercase">
            Reach Us
          </h3>
          <ul className="space-y-3.5 text-xs text-gray-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#86bc42]" />
              <div>
                <div className="font-bold text-gray-200">Head Office</div>
                <span className="leading-relaxed">
                  Living Crystal, House#50/A, 1st Floor, B-1, Road-10, Sector-10,
                  Uttara Model Town, Dhaka-1230
                </span>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5fa4ef]" />
              <div>
                <div className="font-bold text-gray-200">
                  Warehouse &amp; Service
                </div>
                <span>Sector-10, Uttara Model Town, Dhaka-1230</span>
              </div>
            </li>
            <li className="flex flex-wrap items-center gap-2">
              <PhoneCall className="h-4 w-4 shrink-0 text-[#86bc42]" />
              <a href="tel:+8809696046320" className="hover:text-white">
                Hotline: +880-9696-046320
              </a>
              <a
                href="https://wa.me/8801777798986"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#25D366] hover:underline"
              >
                WhatsApp Support
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#5fa4ef]" />
              <a
                href="mailto:info@smartsolution-bd.com"
                className="hover:text-white"
              >
                info@smartsolution-bd.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright & Security Badges Bar */}
      <div className="border-t border-white/10 bg-[#0b0e11]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-gray-400 sm:flex-row">
          <p>
            &copy; 2012&ndash;2026 Smart Solution Bangladesh. All Rights
            Reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-bold tracking-wider text-gray-300 uppercase">
              <Lock className="h-3 w-3 text-[#86bc42]" />
              256-Bit SSL Secure
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-bold tracking-wider text-gray-300 uppercase">
              <ShieldCheck className="h-3 w-3 text-[#5fa4ef]" />
              100% Genuine OEM
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
