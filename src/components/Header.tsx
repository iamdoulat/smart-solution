"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Heart,
  Loader2,
  Mail,
  Menu,
  PackageSearch,
  Phone,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatBDT, parseStoreMinorPrice } from "@/lib/format";
import type { ProductCategory } from "@/lib/types";

interface HeaderProps {
  categories: ProductCategory[];
}

interface LiveSearchItem {
  id: number;
  name: string;
  slug: string;
  sku: string;
  price: number;
  inStock: boolean;
  image: string;
}

export function Header({ categories }: HeaderProps) {
  const router = useRouter();
  const { cart, openDrawer } = useCart();
  const { items: wishlistItems } = useWishlist();

  const [searchQuery, setSearchQuery] = useState("");
  const [liveResults, setLiveResults] = useState<LiveSearchItem[]>([]);
  const [liveTotal, setLiveTotal] = useState(0);
  const [searching, setSearching] = useState(false);
  const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [topBarIdx, setTopBarIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTopBarIdx((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(timer);
  }, []);
  const [catOpen, setCatOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const desktopSearchRef = useRef<HTMLDivElement>(null);

  const itemsCount = cart?.items_count ?? 0;
  const wishlistCount = wishlistItems.length;
  const minorUnit = cart?.totals?.currency_minor_unit ?? 2;
  const subtotal = parseStoreMinorPrice(cart?.totals?.total_price, minorUnit);

  // Close live search dropdown on outside click or Escape
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        desktopSearchRef.current &&
        !desktopSearchRef.current.contains(e.target as Node)
      ) {
        setSearchDropdownOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setSearchDropdownOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Debounced live product search when 2+ characters are typed
  useEffect(() => {
    const q = searchQuery.trim();
    if (q.length < 2) {
      setLiveResults([]);
      setLiveTotal(0);
      setSearching(false);
      return;
    }

    const controller = new AbortController();
    setSearching(true);
    setSearchDropdownOpen(true);

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/products/search?q=${encodeURIComponent(q)}`,
          { signal: controller.signal }
        );
        if (res.ok) {
          const data = await res.json();
          setLiveResults(data.products ?? []);
          setLiveTotal(data.total ?? 0);
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setLiveResults([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setSearching(false);
        }
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchDropdownOpen(false);
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
    setMobileMenuOpen(false);
  }

  return (
    <>
      {/* Top Gradient Accent Hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#1A5DA7] via-[#86bc42] to-[#1A5DA7]" />

      {/* Top Utility Bar (scrolls away when scrolling down) */}
      <div className="bg-[#0b0e11] text-[11px] text-gray-300 sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-4">
          {/* Mobile animated single-item ticker */}
          <div className="flex min-w-0 flex-1 items-center sm:hidden">
            {topBarIdx === 0 && (
              <a
                href="tel:+8809696046320"
                className="flex items-center gap-1.5 truncate text-[11px] transition-opacity duration-300 hover:text-[#9be04a]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#86bc42]" />
                <span>+880-9696-046320</span>
              </a>
            )}
            {topBarIdx === 1 && (
              <a
                href="https://wa.me/8801777798986"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 truncate text-[11px] transition-opacity duration-300 hover:text-[#25D366]"
              >
                <span className="font-semibold text-[#25D366]">WhatsApp:</span>
                <span>+880 177 779 8986</span>
              </a>
            )}
            {topBarIdx === 2 && (
              <a
                href="mailto:info@smartsolution-bd.com"
                className="flex items-center gap-1.5 truncate text-[11px] transition-opacity duration-300 hover:text-[#9be04a]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#5fa4ef]" />
                <span className="truncate">info@smartsolution-bd.com</span>
              </a>
            )}
          </div>

          <div className="hidden flex-wrap items-center gap-3.5 sm:flex sm:gap-5">
            <a
              href="tel:+8809696046320"
              className="flex items-center gap-1.5 transition-colors hover:text-[#9be04a]"
            >
              <Phone className="h-3.5 w-3.5 text-[#86bc42]" />
              <span>+880-9696-046320</span>
            </a>
            <a
              href="https://wa.me/8801777798986"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 transition-colors hover:text-[#25D366] sm:flex"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[#25D366]"
              >
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.46 18.31h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.89 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.71.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
              </svg>
              <span className="font-semibold text-[#25D366]">WhatsApp:</span>
              <span>+880 177 779 8986</span>
            </a>
            <a
              href="mailto:info@smartsolution-bd.com"
              className="hidden items-center gap-1.5 transition-colors hover:text-[#9be04a] md:flex"
            >
              <Mail className="h-3.5 w-3.5 text-[#5fa4ef]" />
              <span>info@smartsolution-bd.com</span>
            </a>
          </div>

          <div className="flex items-center gap-3.5 sm:gap-4">
            <Link
              href="/order-tracking"
              className="flex items-center gap-1 transition-colors hover:text-[#9be04a]"
            >
              <PackageSearch className="h-3.5 w-3.5 text-[#86bc42]" />
              <span>Track Order</span>
            </Link>
            <Link
              href="/page/service-support"
              className="hidden transition-colors hover:text-white sm:inline"
            >
              Service &amp; Support
            </Link>
            <Link
              href="/page/faq"
              className="hidden transition-colors hover:text-white md:inline"
            >
              FAQ
            </Link>
            <Link
              href="/page/contact-us"
              className="transition-colors hover:text-white"
            >
              Contact Us
            </Link>
            <span className="hidden rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-bold text-gray-200 sm:inline">
              BDT ৳
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Main Header & Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#121619] text-white shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
        {/* Main Header */}
        <div className="relative bg-gradient-to-r from-[#121619] via-[#171d22] to-[#121619]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-5 sm:px-4 sm:py-3">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex min-w-0 flex-1 items-center transition-transform hover:scale-[1.01] md:flex-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/smart-solution-logo.gif"
              alt="Smart Solution - Industrial Sewing Machine and Spare Parts Supplier in Bangladesh"
              width={730}
              height={130}
              className="h-auto max-h-11 w-full max-w-[230px] object-contain object-left sm:h-11 sm:w-auto sm:max-w-none"
            />
          </Link>

          {/* Full-Width Live Product Search Box (Desktop) */}
          <div ref={desktopSearchRef} className="relative hidden flex-1 md:block">
            <form onSubmit={handleSearch} className="w-full">
              <div className="flex w-full items-center overflow-hidden rounded-xl border border-white/15 bg-white/[0.07] backdrop-blur-md transition-colors focus-within:border-[#86bc42] focus-within:bg-white/[0.1]">
                <Search className="ml-4 h-4 w-4 shrink-0 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => {
                    if (searchQuery.trim().length >= 2) {
                      setSearchDropdownOpen(true);
                    }
                  }}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search sewing machines, parts, SKU (e.g. JUKI, DDL-8700, 3100517)..."
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none"
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setLiveResults([]);
                      setSearchDropdownOpen(false);
                    }}
                    aria-label="Clear search"
                    className="mr-1 rounded-md p-1 text-gray-400 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}

                <button
                  type="submit"
                  aria-label="Search products"
                  className="m-1 flex shrink-0 items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] px-5 py-2 text-xs font-bold text-white shadow-sm transition-opacity hover:opacity-95 sm:text-sm"
                >
                  <Search className="h-4 w-4" />
                  <span>Search</span>
                </button>
              </div>
            </form>

            {/* Live Product Search Results Dropdown */}
            {searchDropdownOpen && searchQuery.trim().length >= 2 && (
              <div className="absolute top-full right-0 left-0 z-50 mt-2 overflow-hidden rounded-2xl border border-white/15 bg-[#161c20] shadow-2xl backdrop-blur-xl">
                {searching ? (
                  <div className="flex items-center justify-center gap-2 px-4 py-6 text-sm text-gray-300">
                    <Loader2 className="h-4 w-4 animate-spin text-[#86bc42]" />
                    <span>Searching Smart Solution catalog...</span>
                  </div>
                ) : liveResults.length === 0 ? (
                  <div className="px-4 py-6 text-center text-sm text-gray-400">
                    No matching machines or parts found for &ldquo;
                    {searchQuery.trim()}&rdquo;.
                  </div>
                ) : (
                  <>
                    <ul className="divide-y divide-white/10">
                      {liveResults.map((item) => (
                        <li key={item.id}>
                          <Link
                            href={`/product/${item.slug}`}
                            onClick={() => setSearchDropdownOpen(false)}
                            className="flex items-center gap-3.5 px-4 py-3 transition-colors hover:bg-white/[0.06]"
                          >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1">
                              {item.image ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="h-full w-full object-contain"
                                />
                              ) : (
                                <span className="text-[9px] font-bold text-gray-400">
                                  No Img
                                </span>
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-sm font-semibold text-white">
                                {item.name}
                              </div>
                              <div className="mt-0.5 flex items-center gap-2 text-[11px] text-gray-400">
                                {item.sku && <span>SKU: {item.sku}</span>}
                                <span
                                  className={
                                    item.inStock
                                      ? "text-[#9be04a]"
                                      : "text-red-400"
                                  }
                                >
                                  {item.inStock ? "In Stock" : "Out of Stock"}
                                </span>
                              </div>
                            </div>
                            <div className="shrink-0 text-right text-sm font-bold text-[#b5e877]">
                              {formatBDT(item.price)}
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/shop?search=${encodeURIComponent(
                        searchQuery.trim()
                      )}`}
                      onClick={() => setSearchDropdownOpen(false)}
                      className="flex items-center justify-center gap-1.5 border-t border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-bold text-[#9be04a] transition-colors hover:bg-white/[0.08]"
                    >
                      <span>
                        View all {liveTotal > 0 ? `${liveTotal} ` : ""}results
                        for &ldquo;{searchQuery.trim()}&rdquo;
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Right E-Commerce Action Icons */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            {/* Track Order (Desktop Icon) */}
            <Link
              href="/order-tracking"
              title="Track Order"
              className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-gray-200 transition-all hover:border-[#86bc42]/60 hover:bg-white/[0.08] hover:text-white xl:flex"
            >
              <PackageSearch className="h-4.5 w-4.5 text-[#5fa4ef]" />
              <div className="leading-tight">
                <div className="text-[10px] text-gray-400">Orders</div>
                <div className="text-xs font-bold">Track</div>
              </div>
            </Link>

            {/* Wishlist Icon */}
            <Link
              href="/wishlist"
              aria-label={`Wishlist (${wishlistCount} items)`}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2 text-gray-200 transition-all hover:border-[#86bc42]/60 hover:bg-white/[0.08] hover:text-white sm:px-3"
            >
              <div className="relative">
                <Heart className="h-5 w-5 text-gray-200" />
                <span className="absolute -top-2 -right-2 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#1A5DA7] px-1 text-[10px] font-bold text-white ring-2 ring-[#121619]">
                  {wishlistCount}
                </span>
              </div>
              <div className="hidden leading-tight lg:block">
                <div className="text-[10px] text-gray-400">Saved</div>
                <div className="text-xs font-bold">Wishlist</div>
              </div>
            </Link>

            {/* User Account Dropdown */}
            <div
              className="relative hidden md:block"
              onMouseEnter={() => setAccountOpen(true)}
              onMouseLeave={() => setAccountOpen(false)}
            >
              <Link
                href="/account"
                onClick={() => setAccountOpen(false)}
                aria-label="User Account"
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2 text-gray-200 transition-all hover:border-[#86bc42]/60 hover:bg-white/[0.08] hover:text-white sm:px-3"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1A5DA7]/25 text-[#68b5ff]">
                  <User className="h-4 w-4" />
                </div>
                <div className="hidden leading-tight lg:block">
                  <div className="text-[10px] text-gray-400">Account</div>
                  <div className="flex items-center gap-0.5 text-xs font-bold">
                    <span>Sign In</span>
                    <ChevronDown className="h-3 w-3 text-gray-400" />
                  </div>
                </div>
              </Link>

              {accountOpen && (
                <div className="absolute top-full right-0 z-50 mt-1 w-56 rounded-xl border border-white/15 bg-[#161c20] py-2 shadow-2xl backdrop-blur-xl">
                  <div className="border-b border-white/10 px-4 py-2">
                    <div className="text-xs font-bold text-white">
                      Buyer Account
                    </div>
                    <div className="text-[11px] text-gray-400">
                      Smart Solution Portal
                    </div>
                  </div>
                  <Link
                    href="/account"
                    onClick={() => setAccountOpen(false)}
                    className="block px-4 py-2 text-xs font-medium text-gray-200 hover:bg-white/5 hover:text-[#9be04a]"
                  >
                    Account Overview
                  </Link>
                  <a
                    href="https://smartsolution-bd.com/my-account/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center justify-between px-4 py-2 text-xs font-medium text-gray-200 hover:bg-white/5 hover:text-[#9be04a]"
                  >
                    <span>Sign In / Register</span>
                    <ExternalLink className="h-3 w-3 text-gray-400" />
                  </a>
                  <Link
                    href="/order-tracking"
                    onClick={() => setAccountOpen(false)}
                    className="block px-4 py-2 text-xs font-medium text-gray-200 hover:bg-white/5 hover:text-[#9be04a]"
                  >
                    Track Order
                  </Link>
                  <Link
                    href="/wishlist"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center justify-between px-4 py-2 text-xs font-medium text-gray-200 hover:bg-white/5 hover:text-[#9be04a]"
                  >
                    <span>My Wishlist</span>
                    <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] font-bold">
                      {wishlistCount}
                    </span>
                  </Link>
                </div>
              )}
            </div>

            {/* Shopping Cart Button */}
            <button
              type="button"
              onClick={openDrawer}
              className="flex items-center gap-2.5 rounded-xl border border-[#86bc42]/40 bg-[#86bc42]/15 px-3 py-2 text-left transition-all hover:border-[#86bc42] hover:bg-[#86bc42]/25"
            >
              <div className="relative">
                <ShoppingCart className="h-5 w-5 text-[#9be04a]" />
                <span className="absolute -top-2 -right-2 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#86bc42] px-1 text-[10px] font-bold text-[#0e1214] ring-2 ring-[#121619]">
                  {itemsCount}
                </span>
              </div>
              <div className="hidden sm:block">
                <div className="text-[10px] leading-tight text-gray-300">
                  My Cart
                </div>
                <div className="text-xs font-extrabold text-white">
                  {subtotal > 0 ? formatBDT(subtotal) : "৳0"}
                </div>
              </div>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="rounded-xl border border-white/15 bg-white/5 p-2 text-gray-200 hover:bg-white/10 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="hidden border-t border-white/10 bg-[#161b1f]/95 backdrop-blur-md md:block">
        <div className="mx-auto flex max-w-7xl items-center gap-5 px-4 lg:gap-6">
          {/* Categories Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCatOpen(true)}
            onMouseLeave={() => setCatOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCatOpen((v) => !v)}
              className="flex items-center gap-2 bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-95"
            >
              <Menu className="h-4 w-4" />
              <span>All Categories</span>
              <ChevronDown className="h-4 w-4" />
            </button>

            {catOpen && (
              <div className="absolute top-full left-0 z-50 w-64 rounded-b-xl border border-white/15 bg-[#161c20] py-2 shadow-2xl">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/shop?category=${encodeURIComponent(
                      String(cat.id > 1000 ? cat.id : cat.slug)
                    )}`}
                    onClick={() => setCatOpen(false)}
                    className="flex items-center justify-between px-4 py-2 text-sm text-gray-200 transition-colors hover:bg-white/5 hover:text-[#9be04a]"
                  >
                    <span>{cat.name}</span>
                    {typeof cat.count === "number" && (
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-gray-400">
                        {cat.count}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Primary Nav Links */}
          <div className="flex items-center gap-5 text-sm font-semibold text-gray-200 lg:gap-6">
            <Link
              href="/"
              className="py-2.5 transition-colors hover:text-[#9be04a]"
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="py-2.5 transition-colors hover:text-[#9be04a]"
            >
              Shop
            </Link>
            <Link
              href="/page/services"
              className="py-2.5 transition-colors hover:text-[#9be04a]"
            >
              Services
            </Link>
            <Link
              href="/page/about-us"
              className="py-2.5 transition-colors hover:text-[#9be04a]"
            >
              About Us
            </Link>
            <Link
              href="/page/contact-us"
              className="py-2.5 transition-colors hover:text-[#9be04a]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Menu & Search */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#14191d] px-4 py-4 md:hidden">
          <form onSubmit={handleSearch} className="mb-3 flex">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search machines, parts, SKU..."
              className="w-full rounded-l-xl border border-r-0 border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="rounded-r-xl bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] px-4 py-2 text-sm font-bold text-white"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          {searchQuery.trim().length >= 2 && liveResults.length > 0 && (
            <div className="mb-4 overflow-hidden rounded-xl border border-white/15 bg-[#161c20]">
              <ul className="divide-y divide-white/10">
                {liveResults.slice(0, 4).map((item) => (
                  <li key={`m-${item.id}`}>
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between gap-2 px-3 py-2 text-xs text-gray-200 hover:bg-white/5"
                    >
                      <span className="truncate font-semibold">{item.name}</span>
                      <span className="shrink-0 font-bold text-[#b5e877]">
                        {formatBDT(item.price)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mb-3 grid grid-cols-3 gap-2 text-center text-xs font-semibold">
            <Link
              href="/account"
              onClick={() => setMobileMenuOpen(false)}
              className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-gray-200"
            >
              <User className="h-4 w-4 text-[#68b5ff]" />
              <span>Account</span>
            </Link>
            <Link
              href="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-gray-200"
            >
              <Heart className="h-4 w-4 text-[#9be04a]" />
              <span>Wishlist ({wishlistCount})</span>
            </Link>
            <Link
              href="/order-tracking"
              onClick={() => setMobileMenuOpen(false)}
              className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-gray-200"
            >
              <PackageSearch className="h-4 w-4 text-[#86bc42]" />
              <span>Track Order</span>
            </Link>
          </div>

          <div className="flex flex-col space-y-1.5 text-sm font-semibold text-gray-200">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-2.5 py-2 hover:bg-white/5"
            >
              Home
            </Link>
            <Link
              href="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-2.5 py-2 hover:bg-white/5"
            >
              Shop All Products
            </Link>
            <Link
              href="/shop?search=JUKI"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-2.5 py-2 hover:bg-white/5"
            >
              JUKI Machines &amp; Parts
            </Link>
            <Link
              href="/shop?search=YAMATO"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-2.5 py-2 hover:bg-white/5"
            >
              YAMATO Spare Parts
            </Link>
            <Link
              href="/page/services"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-2.5 py-2 hover:bg-white/5"
            >
              Services
            </Link>
            <Link
              href="/page/about-us"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-2.5 py-2 hover:bg-white/5"
            >
              About Us
            </Link>
            <Link
              href="/page/contact-us"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-2.5 py-2 hover:bg-white/5"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
      </header>
    </>
  );
}
