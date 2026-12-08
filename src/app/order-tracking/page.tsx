"use client";

import React, { useState } from "react";
import { ExternalLink, PackageSearch } from "lucide-react";

export default function OrderTrackingPage() {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    window.open("https://smartsolution-bd.com/order-tracking/", "_blank");
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-xs">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#86bc42]/15 text-[#6fa031]">
          <PackageSearch className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Track Your Order</h1>
        <p className="mt-1 text-sm text-gray-500">
          Enter your Order ID and billing email, or call our Dhaka
          dispatch desk at +880-9696-046320.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-700">
              Order ID
            </label>
            <input
              type="text"
              required
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="Found in your order confirmation email (e.g. 14250)"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#86bc42] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-700">
              Billing Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email you used during checkout"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#86bc42] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#86bc42] px-6 py-3 text-sm font-bold text-white hover:bg-[#6fa031]"
          >
            <span>Check Order Status on Smart Solution</span>
            <ExternalLink className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
