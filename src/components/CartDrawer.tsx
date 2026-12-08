"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatBDT, parseStoreMinorPrice } from "@/lib/format";

export function CartDrawer() {
  const {
    cart,
    isDrawerOpen,
    closeDrawer,
    updateItemQuantity,
    removeItem,
    isLoading,
  } = useCart();

  if (!isDrawerOpen) return null;

  const items = cart?.items ?? [];
  const minorUnit = cart?.totals?.currency_minor_unit ?? 2;
  const totalPrice = parseStoreMinorPrice(cart?.totals?.total_price, minorUnit);

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <div
        className="fixed inset-0 bg-[#0b0e11]/65 backdrop-blur-sm transition-opacity"
        onClick={closeDrawer}
      />
      <aside className="relative z-10 flex h-full w-full flex-col bg-[#f8faf7] shadow-2xl sm:max-w-md">
        {/* Top brand accent */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#1A5DA7] via-[#86bc42] to-[#1A5DA7]" />

        {/* Dark Header matching site theme */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#121619] via-[#171d22] to-[#121619] px-4 py-4 text-white sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#86bc42]/15 text-[#86bc42]">
              <ShoppingBag className="h-4 w-4" />
            </span>
            <h2 className="text-base font-bold tracking-tight sm:text-lg">
              Shopping Cart
            </h2>
            <span className="rounded-full bg-[#86bc42] px-2 py-0.5 text-xs font-extrabold text-[#0f1316]">
              {cart?.items_count ?? 0}
            </span>
          </div>
          <button
            onClick={closeDrawer}
            aria-label="Close cart"
            className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-gray-300 transition-colors hover:border-[#86bc42]/50 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-2xl border border-[#86bc42]/25 bg-white p-5 shadow-xs">
                <ShoppingBag className="h-9 w-9 text-[#1a5da7]" />
              </div>
              <p className="text-base font-bold text-[#121619]">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-gray-500 sm:text-sm">
                Browse our industrial sewing machines, servo motors, and genuine OEM spare parts.
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="mt-5 rounded-xl bg-gradient-to-r from-[#1a5da7] to-[#86bc42] px-6 py-2.5 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {items.map((item) => {
                const linePrice = parseStoreMinorPrice(
                  item.totals.line_total,
                  item.totals.currency_minor_unit
                );
                const imgSrc = item.images?.[0]?.thumbnail || item.images?.[0]?.src;
                return (
                  <li key={item.key} className="flex gap-3.5 py-4">
                    <div className="h-18 w-18 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                      {imgSrc ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={imgSrc}
                          alt={item.name}
                          className="h-full w-full object-contain p-1"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
                          No Image
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <p className="line-clamp-2 text-sm font-semibold text-gray-900">
                          {item.name}
                        </p>
                        <button
                          onClick={() => removeItem(item.key)}
                          disabled={isLoading}
                          aria-label={`Remove ${item.name}`}
                          className="text-gray-400 hover:text-red-500 disabled:opacity-40"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center rounded-md border border-gray-200">
                          <button
                            onClick={() =>
                              item.quantity > 1
                                ? updateItemQuantity(item.key, item.quantity - 1)
                                : removeItem(item.key)
                            }
                            disabled={isLoading}
                            className="px-2 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold text-gray-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateItemQuantity(item.key, item.quantity + 1)
                            }
                            disabled={isLoading}
                            className="px-2 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-gray-900">
                          {formatBDT(linePrice)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-200 bg-gray-50 p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Subtotal</span>
              <span className="text-lg font-bold text-gray-900">
                {formatBDT(totalPrice)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-100"
              >
                View Cart
              </Link>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="flex items-center justify-center rounded-lg bg-[#86bc42] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6fa031]"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
