import type { Metadata } from "next";
import { AccountPortal } from "@/components/AccountPortal";

export const metadata: Metadata = {
  title: "My Account",
  description:
    "Manage your Smart Solution orders, billing and shipping addresses, and buyer account.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 border-b border-gray-200 pb-5">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          My Account
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your Smart Solution orders, addresses, saved equipment, and buyer account
        </p>
      </div>

      <AccountPortal />
    </div>
  );
}
