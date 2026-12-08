"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatBDT, parseStoreMinorPrice } from "@/lib/format";

interface OrderResult {
  order_id: number;
  order_number?: string;
  status: string;
  payment_method: string;
}

export default function CheckoutPage() {
  const { cart, refreshCart } = useCart();
  const items = cart?.items ?? [];
  const minorUnit = cart?.totals?.currency_minor_unit ?? 2;
  const total = parseStoreMinorPrice(cart?.totals?.total_price, minorUnit);

  const availablePayments = cart?.payment_methods?.length
    ? cart.payment_methods
    : ["cheque"];

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    company: "",
    phone: "",
    email: "",
    address_1: "",
    city: "Dhaka",
    postcode: "1230",
    payment_method: availablePayments[0],
    customer_note: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = useState<OrderResult | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const address = {
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim() || "-",
      company: form.company.trim(),
      address_1: form.address_1.trim(),
      address_2: "",
      city: form.city.trim(),
      state: "BD-13",
      postcode: form.postcode.trim(),
      country: "BD",
      email: form.email.trim(),
      phone: form.phone.trim(),
    };

    try {
      const res = await fetch("/api/store/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          billing_address: address,
          shipping_address: address,
          payment_method: form.payment_method,
          customer_note: form.customer_note.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(
          data?.message ||
            "Could not place order. Please check your details and try again."
        );
      } else {
        setOrderSuccess(data);
        await refreshCart();
      }
    } catch {
      setError("Network error while submitting your order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (orderSuccess) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14">
        <div className="rounded-2xl border border-[#86bc42]/40 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#86bc42]/15 text-[#6fa031]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900">
            Order Placed Successfully!
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Thank you for ordering from Smart Solution. Your order has been
            received and confirmed.
          </p>
          <div className="mt-6 rounded-xl bg-gray-50 p-4 text-sm">
            <div className="flex justify-between py-1">
              <span className="text-gray-500">Order ID:</span>
              <span className="font-bold text-gray-900">
                #{orderSuccess.order_number || orderSuccess.order_id}
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-gray-500">Status:</span>
              <span className="font-semibold text-[#6fa031] capitalize">
                {orderSuccess.status}
              </span>
            </div>
          </div>
          <div className="mt-7 flex justify-center gap-3">
            <Link
              href="/shop"
              className="rounded-lg bg-[#86bc42] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#6fa031]"
            >
              Continue Shopping
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-gray-300 bg-white px-6 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold text-gray-900 sm:text-3xl">
        Checkout
      </h1>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-gray-800">
            Your cart is empty.
          </p>
          <Link
            href="/shop"
            className="mt-4 inline-block rounded-lg bg-[#86bc42] px-5 py-2.5 text-sm font-bold text-white"
          >
            Go to Shop
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Billing & Shipping Form */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="mb-4 text-lg font-bold text-gray-900">
                Billing &amp; Delivery Details
              </h2>

              {error && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    First Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.first_name}
                    onChange={(e) =>
                      setForm({ ...form, first_name: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#86bc42] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={form.last_name}
                    onChange={(e) =>
                      setForm({ ...form, last_name: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#86bc42] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Factory / Company Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) =>
                      setForm({ ...form, company: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#86bc42] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+880 1XXX-XXXXXX"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#86bc42] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#86bc42] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Street / Factory Address *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="House, Road, Sector / Industrial Area"
                    value={form.address_1}
                    onChange={(e) =>
                      setForm({ ...form, address_1: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#86bc42] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    City / District *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#86bc42] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Postal Code *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.postcode}
                    onChange={(e) =>
                      setForm({ ...form, postcode: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#86bc42] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-gray-700">
                    Order Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={form.customer_note}
                    onChange={(e) =>
                      setForm({ ...form, customer_note: e.target.value })
                    }
                    placeholder="Delivery instructions or machine model notes..."
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#86bc42] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary & Payment */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="mb-4 text-lg font-bold text-gray-900">
                Your Order
              </h2>
              <ul className="divide-y divide-gray-100 border-b border-gray-100 pb-3 text-sm">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="flex items-center justify-between gap-3 py-2.5"
                  >
                    <span className="text-gray-700">
                      {item.name}{" "}
                      <strong className="text-gray-900">
                        &times; {item.quantity}
                      </strong>
                    </span>
                    <span className="shrink-0 font-semibold text-gray-900">
                      {formatBDT(
                        parseStoreMinorPrice(
                          item.totals.line_total,
                          item.totals.currency_minor_unit
                        )
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center justify-between text-base font-bold text-gray-900">
                <span>Total</span>
                <span className="text-xl text-[#1f2428]">
                  {formatBDT(total)}
                </span>
              </div>

              {/* Payment Method */}
              <div className="mt-6">
                <h3 className="mb-2 text-xs font-bold tracking-wider text-gray-500 uppercase">
                  Payment Method
                </h3>
                <div className="space-y-2">
                  {availablePayments.map((pm) => (
                    <label
                      key={pm}
                      className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-gray-200 p-3 text-sm font-medium text-gray-800 hover:border-[#86bc42]"
                    >
                      <input
                        type="radio"
                        name="payment_method"
                        value={pm}
                        checked={form.payment_method === pm}
                        onChange={(e) =>
                          setForm({ ...form, payment_method: e.target.value })
                        }
                        className="accent-[#86bc42]"
                      />
                      <span className="capitalize">
                        {pm === "cheque"
                          ? "Check / Bank Transfer / Cash on Delivery"
                          : pm.replace(/_/g, " ")}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#86bc42] px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#6fa031] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Placing Order...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4" />
                    <span>Place Order</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
