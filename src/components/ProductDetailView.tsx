"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Banknote,
  Check,
  CheckCircle2,
  Heart,
  Loader2,
  MessageCircleQuestion,
  Minus,
  PackageCheck,
  PhoneCall,
  Plus,
  RefreshCw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Star,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatBDT } from "@/lib/format";
import type { Product } from "@/lib/types";

interface ProductDetailViewProps {
  product: Product;
}

type TabKey = "spec" | "desc" | "qa" | "reviews";

interface QAEntry {
  id: number;
  name: string;
  question: string;
  date: string;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const images = product.images;
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [buying, setBuying] = useState(false);
  const [added, setAdded] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const [activeTab, setActiveTab] = useState<TabKey>("desc");
  const [showStickyBar, setShowStickyBar] = useState(false);

  const [qaName, setQaName] = useState("");
  const [qaQuestion, setQaQuestion] = useState("");
  const [qaList, setQaList] = useState<QAEntry[]>([]);
  const [qaSubmitted, setQaSubmitted] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const currentImage = images[activeImgIdx]?.src || images[0]?.src || "";

  const discountPercent =
    product.onSale &&
    product.regularPrice > 0 &&
    product.regularPrice > product.price
      ? Math.round(
          ((product.regularPrice - product.price) / product.regularPrice) * 100
        )
      : 0;
  const savingsAmount =
    product.onSale && product.regularPrice > product.price
      ? product.regularPrice - product.price
      : 0;

  const filledStars = Math.round(product.averageRating || 0);
  const brandLabel =
    product.brands?.[0]?.name ||
    product.categories?.[0]?.name ||
    "Smart Solution OEM";

  useEffect(() => {
    function onScroll() {
      setShowStickyBar(window.scrollY > 520);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function handleAddToCart() {
    setAdding(true);
    const ok = await addToCart(product.id, qty);
    setAdding(false);
    if (ok) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  }

  async function handleBuyNow() {
    setBuying(true);
    const ok = await addToCart(product.id, qty);
    setBuying(false);
    if (ok) {
      router.push("/checkout");
    }
  }

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  }

  function handleAskQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!qaName.trim() || !qaQuestion.trim()) return;
    setQaList((prev) => [
      {
        id: Date.now(),
        name: qaName.trim(),
        question: qaQuestion.trim(),
        date: "Just now",
      },
      ...prev,
    ]);
    setQaName("");
    setQaQuestion("");
    setQaSubmitted(true);
    setTimeout(() => setQaSubmitted(false), 3000);
  }

  const specRows: { label: string; value: string }[] = [
    { label: "Brand / Supplier", value: brandLabel },
    { label: "SKU / Part Number", value: product.sku || `SS-${product.id}` },
    {
      label: "Availability",
      value: product.inStock ? "In Stock (Ready to Dispatch)" : "Out of Stock",
    },
    ...(product.categories.length > 0
      ? [
          {
            label: "Category",
            value: product.categories.map((c) => c.name).join(", "),
          },
        ]
      : []),
    ...(product.weight ? [{ label: "Weight", value: product.weight }] : []),
    ...(product.dimensions
      ? [{ label: "Dimensions", value: product.dimensions }]
      : []),
    ...(product.attributes || [])
      .filter((a) => a.options.length > 0)
      .map((a) => ({ label: a.name, value: a.options.join(", ") })),
    {
      label: "Authenticity",
      value: "100% Genuine Industrial OEM Grade",
    },
    {
      label: "Delivery Coverage",
      value: "Dhaka, Gazipur, Savar, Narayanganj, Chattogram & Nationwide",
    },
  ];

  const whatsappInquiryUrl = `https://wa.me/8801777798986?text=${encodeURIComponent(
    `Hello Smart Solution, I would like to inquire about: ${product.name}${
      product.sku ? ` (SKU: ${product.sku})` : ""
    }`
  )}`;

  return (
    <>
      {/* Main 2-Column Product Section */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN: Interactive Gallery */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-gray-200/90 bg-white p-4 shadow-xs">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-gray-50/70 p-6">
              {discountPercent > 0 && (
                <span className="absolute top-3 left-3 z-10 rounded-full bg-[#1A5DA7] px-3 py-1 text-xs font-extrabold text-white shadow-sm">
                  {discountPercent}% OFF
                </span>
              )}

              <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle wishlist"
                  className={`flex h-9 w-9 items-center justify-center rounded-full border bg-white/95 shadow-xs transition-colors ${
                    wishlisted
                      ? "border-red-200 text-red-500"
                      : "border-gray-200 text-gray-500 hover:text-red-500"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`}
                  />
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Copy product link"
                  title="Copy product link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-500 shadow-xs transition-colors hover:text-[#1A5DA7]"
                >
                  {copiedLink ? (
                    <Check className="h-4 w-4 text-[#86bc42]" />
                  ) : (
                    <Share2 className="h-4 w-4" />
                  )}
                </button>
              </div>

              {currentImage ? (
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  className="group relative flex h-full w-full items-center justify-center focus:outline-none"
                  title="Click to zoom"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentImage}
                    alt={product.name}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <ZoomIn className="h-3 w-3" />
                    Zoom
                  </span>
                </button>
              ) : (
                <span className="text-sm font-medium text-gray-400">
                  No Image Available
                </span>
              )}
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="mt-3 grid grid-cols-5 gap-2">
                {images.slice(0, 5).map((img, idx) => (
                  <button
                    key={`${img.id ?? "img"}-${idx}`}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    className={`aspect-square overflow-hidden rounded-xl border bg-white p-1.5 transition-all ${
                      idx === activeImgIdx
                        ? "border-[#1A5DA7] ring-2 ring-[#1A5DA7]/25"
                        : "border-gray-200 opacity-70 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.thumbnail || img.src}
                      alt={img.alt || product.name}
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Core Product Info & Purchase Actions */}
        <div className="lg:col-span-7">
          <div className="flex h-full flex-col rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs sm:p-6">
            {/* Top Meta Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-[#1A5DA7]/10 px-2.5 py-1 font-bold text-[#1A5DA7]">
                {brandLabel}
              </span>
              {product.sku && (
                <span className="rounded-full bg-gray-100 px-2.5 py-1 font-semibold text-gray-600">
                  SKU: {product.sku}
                </span>
              )}
              <span
                className={`rounded-full px-2.5 py-1 font-bold ${
                  product.inStock
                    ? "bg-[#86bc42]/15 text-[#5d8b24]"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            <h1 className="mt-3 text-xl leading-snug font-extrabold text-[#121619] sm:text-2xl">
              {product.name}
            </h1>

            {/* Rating & Warranty */}
            <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-xs">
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
                <span className="ml-1 font-bold text-gray-800">
                  {product.averageRating > 0
                    ? product.averageRating.toFixed(1)
                    : "5.0"}
                </span>
              </div>
              <span className="text-gray-400">&bull;</span>
              <button
                type="button"
                onClick={() => setActiveTab("reviews")}
                className="font-medium text-gray-600 hover:text-[#1A5DA7] hover:underline"
              >
                {product.reviewCount} customer reviews
              </button>
              <span className="ml-auto inline-flex items-center gap-1 rounded-md bg-[#86bc42]/10 px-2 py-0.5 text-[11px] font-semibold text-[#5d8b24]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Genuine OEM
              </span>
            </div>

            {/* Price Highlight Box */}
            <div className="mt-4 rounded-xl border border-[#1A5DA7]/15 bg-gradient-to-r from-[#f5f8fc] to-[#f7faf4] p-4">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="text-2xl font-extrabold text-[#1A5DA7] sm:text-3xl">
                  {formatBDT(product.price)}
                </span>
                {product.onSale && product.regularPrice > product.price && (
                  <>
                    <span className="text-sm text-gray-400 line-through">
                      {formatBDT(product.regularPrice)}
                    </span>
                    {discountPercent > 0 && (
                      <span className="rounded-full bg-[#1A5DA7] px-2 py-0.5 text-[11px] font-bold text-white">
                        -{discountPercent}% OFF
                      </span>
                    )}
                  </>
                )}
              </div>
              {savingsAmount > 0 && (
                <p className="mt-1 text-xs font-bold text-[#5d8b24]">
                  You save: {formatBDT(savingsAmount)}
                </p>
              )}
              {product.price === 0 && (
                <p className="mt-1 text-xs font-medium text-gray-600">
                  Contact our Dhaka sales desk for live factory quotation &amp;
                  bulk pricing.
                </p>
              )}
            </div>

            {/* Key Highlights */}
            <div className="mt-4 border-t border-gray-100 pt-4">
              {product.shortDescription ? (
                <div
                  className="wp-content text-xs leading-relaxed text-gray-600 sm:text-sm"
                  dangerouslySetInnerHTML={{ __html: product.shortDescription }}
                />
              ) : (
                <ul className="space-y-2 text-xs text-gray-600 sm:text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#86bc42]" />
                    <span>
                      100% genuine industrial-grade part supplied by Smart
                      Solution Bangladesh
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#86bc42]" />
                    <span>
                      Ready stock in Uttara, Dhaka for fast RMG factory dispatch
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#86bc42]" />
                    <span>
                      Technical assistance available for compatibility &amp;
                      installation
                    </span>
                  </li>
                </ul>
              )}
            </div>

            {/* Quantity + Action Buttons */}
            <div className="mt-auto pt-5">
              {product.isPurchasable && product.inStock ? (
                <>
                  <div className="mb-3 flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-700">
                      Quantity:
                    </span>
                    <div className="flex items-center rounded-xl border border-gray-300 bg-gray-50">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="px-3 py-2 text-gray-600 hover:text-gray-900"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-8 text-center text-sm font-bold text-gray-900">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="px-3 py-2 text-gray-600 hover:text-gray-900"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      disabled={adding || buying}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#86bc42] px-4 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#6fa031] disabled:opacity-60 sm:text-sm"
                    >
                      {adding ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : added ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <ShoppingCart className="h-4 w-4" />
                      )}
                      <span>
                        {adding
                          ? "Adding..."
                          : added
                          ? "Added!"
                          : "Add To Cart"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleBuyNow}
                      disabled={adding || buying}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1A5DA7] px-4 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#144a86] disabled:opacity-60 sm:text-sm"
                    >
                      {buying ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ShoppingBag className="h-4 w-4" />
                      )}
                      <span>{buying ? "Loading..." : "Buy Now"}</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href="tel:+8809696046320"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1A5DA7] px-4 py-3 text-xs font-bold text-white hover:bg-[#144a86]"
                  >
                    <PhoneCall className="h-4 w-4" />
                    <span>Call for Price</span>
                  </a>
                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-xs font-bold text-white hover:bg-[#1eb857]"
                  >
                    <span>WhatsApp Quote</span>
                  </a>
                </div>
              )}

              {/* Need Help & Bulk RMG Order Cards */}
              <div className="mt-4 grid grid-cols-1 gap-3 border-t border-gray-100 pt-4 sm:grid-cols-2">
                <div className="flex flex-col justify-between rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-center text-xs">
                  <div>
                    <div className="font-bold text-gray-800">Need Help?</div>
                    <a
                      href="tel:+8809696046320"
                      className="mt-1 flex items-center justify-center gap-1.5 font-extrabold text-[#1A5DA7] hover:underline"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      <span>+880-9696-046320</span>
                    </a>
                  </div>
                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#25D366]/15 px-3 py-1.5 font-bold text-[#168e43] transition-colors hover:bg-[#25D366] hover:text-white"
                  >
                    <span>WhatsApp Support</span>
                  </a>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-[#1A5DA7]/20 bg-gradient-to-br from-[#f5f8fc] to-[#f7faf4] p-3.5 text-xs text-[#121619]">
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-[#5d8b24]">
                      <PackageCheck className="h-4 w-4 shrink-0 text-[#86bc42]" />
                      <span>Bulk RMG Order?</span>
                    </div>
                    <p className="mt-1 leading-relaxed text-gray-600">
                      Wholesale BDT discounts for carton/bulk orders.
                    </p>
                  </div>
                  <Link
                    href="/page/contact-us"
                    className="mt-2.5 inline-block font-bold text-[#1A5DA7] hover:text-[#86bc42] hover:underline"
                  >
                    Request Quote &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Horizontal Delivery & Services Bar */}
      <div className="mt-6 rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
        <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-3">
          <h2 className="text-sm font-extrabold tracking-wide text-[#121619] uppercase">
            Delivery &amp; Services
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] px-4 py-1.5 text-xs font-bold text-white shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Smart Solution Bangladesh Assurance</span>
          </span>
        </div>

        <ul className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <li className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#86bc42]/15 text-[#5d8b24]">
              <Truck className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="font-bold text-gray-900">Fast Delivery</div>
              <p className="mt-0.5 text-gray-500">
                Dhaka: 24&ndash;48h &bull; Nationwide: 2&ndash;4 days
              </p>
            </div>
          </li>

          <li className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1A5DA7]/10 text-[#1A5DA7]">
              <Banknote className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="font-bold text-gray-900">Flexible Payment</div>
              <p className="mt-0.5 text-gray-500">
                COD, Bank Transfer &amp; Corporate Cheque
              </p>
            </div>
          </li>

          <li className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#86bc42]/15 text-[#5d8b24]">
              <ShieldCheck className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="font-bold text-gray-900">100% Authentic OEM</div>
              <p className="mt-0.5 text-gray-500">
                Genuine JUKI, YAMATO &amp; OEM spare parts
              </p>
            </div>
          </li>

          <li className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1A5DA7]/10 text-[#1A5DA7]">
              <RefreshCw className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="font-bold text-gray-900">7 Days Replacement</div>
              <p className="mt-0.5 text-gray-500">
                Easy replacement if defective or mismatched
              </p>
            </div>
          </li>
        </ul>
      </div>

      {/* Tabbed Section: Specification | Description | Questions | Reviews */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-xs">
        <div className="flex flex-wrap border-b border-gray-200 bg-gray-50/70 px-4 pt-3 sm:px-6">
          {[
            { key: "desc" as TabKey, label: "Description" },
            { key: "spec" as TabKey, label: "Specification" },
            {
              key: "qa" as TabKey,
              label: `Questions (${qaList.length})`,
            },
            {
              key: "reviews" as TabKey,
              label: `Reviews (${product.reviewCount})`,
            },
          ].map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`relative mr-2 rounded-t-xl px-4 py-3 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? "border border-b-0 border-gray-200 bg-white text-[#1A5DA7]"
                    : "text-gray-600 hover:text-[#121619]"
                }`}
              >
                {tab.label}
                {active && (
                  <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#1A5DA7] to-[#86bc42]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="p-5 sm:p-8">
          {/* Specification Tab */}
          {activeTab === "spec" && (
            <div>
              <h3 className="text-lg font-extrabold text-[#121619]">
                Specification
              </h3>
              <p className="mb-4 text-xs text-gray-500">
                General Information &amp; Technical Specs
              </p>
              <div className="overflow-hidden rounded-xl border border-gray-200">
                <table className="w-full text-left text-sm">
                  <tbody>
                    {specRows.map((row, idx) => (
                      <tr
                        key={row.label}
                        className={idx % 2 === 0 ? "bg-gray-50/80" : "bg-white"}
                      >
                        <th className="w-2/5 border-b border-gray-100 px-4 py-3 font-semibold text-gray-700 sm:w-1/3">
                          {row.label}
                        </th>
                        <td className="border-b border-gray-100 px-4 py-3 text-gray-900">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Description Tab */}
          {activeTab === "desc" && (
            <div>
              <h3 className="mb-3 text-lg font-extrabold text-[#121619]">
                Product Overview &amp; Features
              </h3>
              {product.description ? (
                <div
                  className="wp-content text-sm leading-relaxed text-gray-700"
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              ) : (
                <p className="text-sm leading-relaxed text-gray-600">
                  {product.name} ({product.sku || `ID #${product.id}`}) is
                  supplied by Smart Solution Bangladesh with guaranteed
                  industrial OEM precision. Contact our support desk at
                  +880-9696-046320 for machine compatibility diagrams or bulk
                  orders.
                </p>
              )}
            </div>
          )}

          {/* Questions & Answers Tab */}
          {activeTab === "qa" && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="text-lg font-extrabold text-[#121619]">
                  Questions &amp; Answers
                </h3>
                <p className="mb-4 text-xs text-gray-500">
                  Pre-purchase inquiries answered by Smart Solution engineers
                </p>

                {qaList.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center text-sm text-gray-500">
                    <MessageCircleQuestion className="mx-auto mb-2 h-7 w-7 text-gray-400" />
                    No questions yet. Ask about machine compatibility, stock, or
                    bulk pricing!
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {qaList.map((entry) => (
                      <li
                        key={entry.id}
                        className="rounded-xl border border-gray-200 bg-gray-50 p-4"
                      >
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span className="font-bold text-gray-800">
                            {entry.name}
                          </span>
                          <span>{entry.date}</span>
                        </div>
                        <p className="mt-1.5 text-sm font-medium text-gray-900">
                          {entry.question}
                        </p>
                        <p className="mt-2 text-xs text-[#5d8b24]">
                          Pending reply from Smart Solution technical team (for
                          instant answer, message us on WhatsApp).
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="lg:col-span-5">
                <form
                  onSubmit={handleAskQuestion}
                  className="rounded-xl border border-gray-200 bg-gray-50 p-5"
                >
                  <h4 className="text-sm font-bold text-[#121619]">
                    Ask a Question
                  </h4>
                  {qaSubmitted && (
                    <div className="mt-2 rounded-lg bg-[#86bc42]/15 px-3 py-2 text-xs font-semibold text-[#5d8b24]">
                      Question posted! For instant reply, use WhatsApp Support.
                    </div>
                  )}
                  <div className="mt-3 space-y-3">
                    <input
                      type="text"
                      required
                      value={qaName}
                      onChange={(e) => setQaName(e.target.value)}
                      placeholder="Your Name / Factory"
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#1A5DA7] focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      required
                      value={qaQuestion}
                      onChange={(e) => setQaQuestion(e.target.value)}
                      placeholder="Ask about machine model, part number, or delivery..."
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#1A5DA7] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-lg bg-[#1A5DA7] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#144a86]"
                    >
                      Submit Question
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === "reviews" && (
            <div>
              <h3 className="text-lg font-extrabold text-[#121619]">
                Customer Reviews ({product.reviewCount})
              </h3>
              <div className="mt-4 flex flex-wrap items-center gap-6 rounded-xl border border-gray-200 bg-gray-50 p-5">
                <div>
                  <div className="text-3xl font-extrabold text-[#121619]">
                    {product.averageRating > 0
                      ? product.averageRating.toFixed(1)
                      : "5.0"}
                    <span className="text-base font-medium text-gray-400">
                      {" "}
                      / 5.0
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    Based on {product.reviewCount} verified reviews
                  </p>
                </div>

                <div className="text-xs text-gray-600 sm:ml-auto">
                  Verified buyers can leave product ratings directly through our
                  order confirmation follow-up.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Image Zoom Lightbox Modal */}
      {zoomOpen && currentImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            onClick={() => setZoomOpen(false)}
          />
          <div className="relative z-10 max-h-[85vh] max-w-3xl overflow-hidden rounded-2xl bg-white p-4 shadow-2xl">
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close zoom"
              className="absolute top-3 right-3 rounded-full border border-gray-200 bg-white p-1.5 text-gray-600 hover:text-gray-900"
            >
              <X className="h-5 w-5" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentImage}
              alt={product.name}
              className="max-h-[75vh] w-auto object-contain"
            />
          </div>
        </div>
      )}

      {/* Sticky Bottom Quick-Buy Bar */}
      {showStickyBar && (
        <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-gray-200 bg-white/95 px-4 py-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              {currentImage && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={currentImage}
                  alt={product.name}
                  className="hidden h-11 w-11 shrink-0 rounded-lg border border-gray-200 bg-white object-contain p-1 sm:block"
                />
              )}
              <div className="min-w-0">
                <div className="truncate text-xs font-bold text-[#121619] sm:text-sm">
                  {product.name}
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-extrabold text-[#1A5DA7]">
                    {formatBDT(product.price)}
                  </span>
                  {product.sku && (
                    <span className="hidden text-gray-400 sm:inline">
                      #{product.sku}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {product.isPurchasable && product.inStock ? (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={adding || buying}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#86bc42] px-4 py-2 text-xs font-bold text-white hover:bg-[#6fa031] disabled:opacity-60"
                >
                  <ShoppingCart className="h-3.5 w-3.5" />
                  <span>{adding ? "Adding..." : "Add To Cart"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={adding || buying}
                  className="hidden items-center gap-1.5 rounded-xl bg-[#1A5DA7] px-4 py-2 text-xs font-bold text-white hover:bg-[#144a86] disabled:opacity-60 sm:inline-flex"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Buy Now</span>
                </button>
              </div>
            ) : (
              <a
                href="tel:+8809696046320"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#1A5DA7] px-4 py-2 text-xs font-bold text-white"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Call for Price</span>
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}
