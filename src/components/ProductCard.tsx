"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Eye,
  Heart,
  Loader2,
  PhoneCall,
  ShoppingCart,
  Star,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatBDT } from "@/lib/format";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const primaryImage = product.images[0]?.src;
  const wishlisted = isWishlisted(product.id);

  const discountPercent =
    product.onSale &&
    product.regularPrice > 0 &&
    product.regularPrice > product.price
      ? Math.round(
          ((product.regularPrice - product.price) / product.regularPrice) * 100
        )
      : 0;

  const filledStars = Math.round(product.averageRating || 0);

  async function handleAdd() {
    setAdding(true);
    const ok = await addToCart(product.id, 1);
    setAdding(false);
    if (ok) {
      setAdded(true);
      setTimeout(() => setAdded(false), 1800);
    }
  }

  return (
    <>
      <div className="group flex flex-col rounded-2xl border border-gray-200/80 bg-white p-3 shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#86bc42]/60 hover:shadow-[0_12px_28px_rgba(26,93,167,0.1)]">
        {/* Top Row: Discount Badge + Wishlist & Quick View Circles */}
        <div className="mb-2 flex min-h-7 items-center justify-between gap-2">
          <div>
            {discountPercent > 0 ? (
              <span className="inline-flex items-center rounded-full bg-[#1A5DA7] px-2.5 py-0.5 text-[11px] font-bold text-white shadow-xs">
                -{discountPercent}%
              </span>
            ) : !product.inStock ? (
              <span className="inline-flex items-center rounded-full bg-gray-700 px-2.5 py-0.5 text-[10px] font-bold text-white">
                Out of Stock
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={
                wishlisted
                  ? `Remove ${product.name} from wishlist`
                  : `Add ${product.name} to wishlist`
              }
              className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
                wishlisted
                  ? "border-red-200 bg-red-50 text-red-500"
                  : "border-gray-200 bg-gray-50 text-gray-500 hover:border-red-200 hover:bg-white hover:text-red-500"
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${wishlisted ? "fill-current" : ""}`}
              />
            </button>

            <button
              type="button"
              onClick={() => setQuickViewOpen(true)}
              aria-label={`Quick view ${product.name}`}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-gray-500 transition-colors hover:border-[#1A5DA7]/40 hover:bg-white hover:text-[#1A5DA7]"
            >
              <Eye className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Inner Clean White Image Frame */}
        <Link
          href={`/product/${product.slug}`}
          className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-white p-3"
        >
          {primaryImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={primaryImage}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs font-medium text-gray-400">
              No Image Available
            </div>
          )}
        </Link>

        {/* Body */}
        <div className="mt-3 flex flex-1 flex-col">
          <Link
            href={`/product/${product.slug}`}
            className="line-clamp-2 min-h-[2.45rem] text-[13px] leading-snug font-bold text-[#121619] transition-colors hover:text-[#1A5DA7]"
          >
            {product.name}
          </Link>

          <div className="mt-auto pt-2.5">
            {/* Price Row */}
            <div className="flex flex-wrap items-baseline gap-1.5">
              <span className="text-[15px] font-extrabold text-[#1A5DA7]">
                {formatBDT(product.price)}
              </span>
              {product.onSale && product.regularPrice > product.price && (
                <span className="text-xs text-gray-400 line-through">
                  {formatBDT(product.regularPrice)}
                </span>
              )}
            </div>

            {/* Bottom Row: 5-Star Rating + Circular Cart Action */}
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < filledStars
                        ? "fill-amber-400 text-amber-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="ml-1 text-[11px] font-medium text-gray-500">
                  ({product.reviewCount})
                </span>
              </div>

              {product.isPurchasable && product.inStock ? (
                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={adding}
                  aria-label={`Add ${product.name} to cart`}
                  title="Add to Cart"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white shadow-sm transition-all duration-200 disabled:opacity-60 ${
                    added
                      ? "bg-[#86bc42]"
                      : "bg-[#1A5DA7] hover:scale-105 hover:bg-[#86bc42]"
                  }`}
                >
                  {adding ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : added ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <ShoppingCart className="h-4 w-4" />
                  )}
                </button>
              ) : (
                <a
                  href="tel:+8809696046320"
                  aria-label="Call for Price"
                  title="Call for Price: +880-9696-046320"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#1A5DA7]/25 bg-[#1A5DA7]/10 text-[#1A5DA7] transition-all hover:bg-[#1A5DA7] hover:text-white"
                >
                  <PhoneCall className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setQuickViewOpen(false)}
          />
          <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setQuickViewOpen(false)}
              aria-label="Close quick view"
              className="absolute top-3 right-3 z-10 rounded-full border border-gray-200 bg-white p-1.5 text-gray-500 hover:text-gray-900"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-12">
              <div className="flex aspect-square items-center justify-center rounded-xl border border-gray-100 bg-gray-50 p-4 sm:col-span-5">
                {primaryImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={primaryImage}
                    alt={product.name}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <span className="text-xs text-gray-400">No Image</span>
                )}
              </div>

              <div className="flex flex-col justify-between sm:col-span-7">
                <div>
                  {product.sku && (
                    <span className="inline-block rounded bg-gray-100 px-2 py-0.5 text-[11px] font-semibold text-gray-600">
                      SKU: {product.sku}
                    </span>
                  )}
                  <h3 className="mt-2 text-lg font-bold text-[#121619]">
                    {product.name}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-[#1A5DA7]">
                      {formatBDT(product.price)}
                    </span>
                    {product.onSale && product.regularPrice > product.price && (
                      <span className="text-sm text-gray-400 line-through">
                        {formatBDT(product.regularPrice)}
                      </span>
                    )}
                  </div>

                  {product.shortDescription && (
                    <div
                      className="wp-content mt-3 line-clamp-4 text-xs leading-relaxed text-gray-600"
                      dangerouslySetInnerHTML={{
                        __html: product.shortDescription,
                      }}
                    />
                  )}
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {product.isPurchasable && product.inStock ? (
                    <button
                      type="button"
                      onClick={handleAdd}
                      disabled={adding}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#86bc42] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#6fa031] disabled:opacity-60"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      <span>{adding ? "Adding..." : "Add to Cart"}</span>
                    </button>
                  ) : (
                    <a
                      href="tel:+8809696046320"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1A5DA7] px-4 py-2.5 text-xs font-bold text-white"
                    >
                      <PhoneCall className="h-4 w-4" />
                      <span>Call for Price</span>
                    </a>
                  )}
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={() => setQuickViewOpen(false)}
                    className="inline-flex items-center justify-center rounded-xl border border-gray-300 px-4 py-2.5 text-xs font-bold text-gray-800 hover:border-[#1A5DA7] hover:text-[#1A5DA7]"
                  >
                    Full Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
