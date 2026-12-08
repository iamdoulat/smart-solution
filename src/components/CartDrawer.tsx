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
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={closeDrawer}
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#86bc42]" />
            <h2 className="text-lg font-bold text-gray-900">
              Shopping Cart ({cart?.items_count ?? 0})
            </h2>
          </div>
          <button
            onClick={closeDrawer}
            aria-label="Close cart"
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-gray-100 p-4">
                <ShoppingBag className="h-8 w-8 text-gray-400" />
              </div>
              <p className="text-base font-semibold text-gray-800">
                Your cart is empty
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Browse our industrial sewing machines and spare parts.
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="mt-5 rounded-lg bg-[#86bc42] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6fa031]"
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
