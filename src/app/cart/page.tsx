"use client";

import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatBDT, parseStoreMinorPrice } from "@/lib/format";

export default function CartPage() {
  const { cart, isLoading, updateItemQuantity, removeItem } = useCart();
  const items = cart?.items ?? [];
  const minorUnit = cart?.totals?.currency_minor_unit ?? 2;
  const subtotal = parseStoreMinorPrice(cart?.totals?.total_items, minorUnit);
  const total = parseStoreMinorPrice(cart?.totals?.total_price, minorUnit);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold text-gray-900 sm:text-3xl">
        Shopping Cart
      </h1>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <ShoppingBag className="h-8 w-8 text-gray-400" />
          </div>
          <h2 className="text-lg font-bold text-gray-900">
            Your cart is currently empty
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Add industrial sewing machines or spare parts to get started.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#86bc42] px-6 py-3 text-sm font-bold text-white hover:bg-[#6fa031]"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <ul className="divide-y divide-gray-100">
                {items.map((item) => {
                  const unitPrice = parseStoreMinorPrice(
                    item.prices.price,
                    item.prices.currency_minor_unit
                  );
                  const lineTotal = parseStoreMinorPrice(
                    item.totals.line_total,
                    item.totals.currency_minor_unit
                  );
                  const imgSrc =
                    item.images?.[0]?.thumbnail || item.images?.[0]?.src;

                  return (
                    <li
                      key={item.key}
                      className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
                    >
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                        {imgSrc ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={imgSrc}
                            alt={item.name}
                            className="h-full w-full object-contain p-1.5"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
                            No Image
                          </div>
                        )}
                      </div>

                      <div className="flex-1">
                        <h3 className="text-sm font-bold text-gray-900">
                          {item.name}
                        </h3>
                        {item.sku && (
                          <p className="mt-0.5 text-xs text-gray-400">
                            SKU: {item.sku}
                          </p>
                        )}
                        <p className="mt-1 text-xs font-medium text-gray-500">
                          Unit: {formatBDT(unitPrice)}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <div className="flex items-center rounded-lg border border-gray-200">
                          <button
                            onClick={() =>
                              item.quantity > 1
                                ? updateItemQuantity(item.key, item.quantity - 1)
                                : removeItem(item.key)
                            }
                            disabled={isLoading}
                            className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-3 text-sm font-bold text-gray-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateItemQuantity(item.key, item.quantity + 1)
                            }
                            disabled={isLoading}
                            className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="min-w-24 text-right text-sm font-bold text-gray-900">
                          {formatBDT(lineTotal)}
                        </div>

                        <button
                          onClick={() => removeItem(item.key)}
                          disabled={isLoading}
                          aria-label={`Remove ${item.name}`}
                          className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 disabled:opacity-40"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="mb-4 text-lg font-bold text-gray-900">
                Order Summary
              </h2>
              <div className="space-y-3 border-b border-gray-100 pb-4 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Items ({cart?.items_count ?? 0})</span>
                  <span className="font-semibold text-gray-900">
                    {formatBDT(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-xs font-medium text-gray-500">
                    Calculated at checkout
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-base font-bold text-gray-900">Total</span>
                <span className="text-xl font-extrabold text-[#1f2428]">
                  {formatBDT(total)}
                </span>
              </div>
              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#86bc42] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#6fa031]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
