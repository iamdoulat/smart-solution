import Link from "next/link";
import {
  ExternalLink,
  Heart,
  PackageSearch,
  PhoneCall,
  ShoppingBag,
  UserCheck,
} from "lucide-react";

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 border-b border-gray-200 pb-5">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          My Account
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your Smart Solution orders, saved equipment, and buyer account
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* WordPress Customer Portal Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs md:col-span-2">
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A5DA7]/10 text-[#1A5DA7]">
            <UserCheck className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-bold text-gray-900">
            Smart Solution Customer Portal
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            Sign in or register on the Smart Solution customer portal to
            view past invoices, factory billing addresses, and account-level
            order history.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://smartsolution-bd.com/my-account/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1A5DA7] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#144a86]"
            >
              <span>Sign In / Register</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <Link
              href="/order-tracking"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-gray-50 px-5 py-2.5 text-sm font-semibold text-gray-800 hover:border-[#86bc42] hover:bg-white"
            >
              <PackageSearch className="h-4 w-4 text-[#86bc42]" />
              <span>Track an Order</span>
            </Link>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <Link
            href="/cart"
            className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 transition-colors hover:border-[#86bc42]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#86bc42]/15 text-[#6fa031]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900">
                Shopping Cart
              </div>
              <div className="text-xs text-gray-500">
                Review items &amp; checkout
              </div>
            </div>
          </Link>

          <Link
            href="/wishlist"
            className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 transition-colors hover:border-[#86bc42]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <Heart className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900">My Wishlist</div>
              <div className="text-xs text-gray-500">
                View saved parts &amp; machines
              </div>
            </div>
          </Link>

          <a
            href="tel:+8809696046320"
            className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 transition-colors hover:border-[#86bc42]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A5DA7]/10 text-[#1A5DA7]">
              <PhoneCall className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900">
                RMG Buyer Desk
              </div>
              <div className="text-xs text-gray-500">+880-9696-046320</div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
