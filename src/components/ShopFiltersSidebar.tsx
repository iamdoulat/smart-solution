"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronUp, Filter, Search, Star } from "lucide-react";
import type { ProductCategory } from "@/lib/types";

interface ShopFiltersSidebarProps {
  categories: ProductCategory[];
  activeCategory: string;
  activeSearch: string;
  activeMinPrice: string;
  activeMaxPrice: string;
  activeMinRating: string;
  activeInStock: boolean;
  activeOnSale: boolean;
  activeOrderBy: string;
  activeOrder: string;
}

export function ShopFiltersSidebar({
  categories,
  activeCategory,
  activeSearch,
  activeMinPrice,
  activeMaxPrice,
  activeMinRating,
  activeInStock,
  activeOnSale,
  activeOrderBy,
  activeOrder,
}: ShopFiltersSidebarProps) {
  const router = useRouter();

  const [localSearch, setLocalSearch] = useState(activeSearch);
  const [minPrice, setMinPrice] = useState(activeMinPrice || "0");
  const [maxPrice, setMaxPrice] = useState(activeMaxPrice || "150000");

  const [openPrice, setOpenPrice] = useState(true);
  const [openAvail, setOpenAvail] = useState(true);
  const [openRating, setOpenRating] = useState(true);
  const [openCats, setOpenCats] = useState(true);
  const [openBrands, setOpenBrands] = useState(true);

  const activeCategoryName =
    categories.find(
      (c) => String(c.id > 1000 ? c.id : c.slug) === activeCategory
    )?.name || activeCategory;

  function navigateWithParams(overrides: Record<string, string | undefined>) {
    const params = new URLSearchParams();
    const merged: Record<string, string | undefined> = {
      search: activeSearch || undefined,
      category: activeCategory || undefined,
      minPrice: activeMinPrice || undefined,
      maxPrice: activeMaxPrice || undefined,
      minRating: activeMinRating || undefined,
      inStock: activeInStock ? "1" : undefined,
      onSale: activeOnSale ? "1" : undefined,
      orderBy: activeOrderBy !== "date" ? activeOrderBy : undefined,
      order: activeOrder !== "desc" ? activeOrder : undefined,
      ...overrides,
    };

    Object.entries(merged).forEach(([k, v]) => {
      if (v !== undefined && v !== "") {
        params.set(k, v);
      }
    });

    const qs = params.toString();
    router.push(qs ? `/shop?${qs}` : "/shop");
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    navigateWithParams({ search: localSearch.trim() || undefined });
  }

  function handlePriceApply(e: React.FormEvent) {
    e.preventDefault();
    const minNum = Number(minPrice);
    const maxNum = Number(maxPrice);
    navigateWithParams({
      minPrice: minNum > 0 ? String(minNum) : undefined,
      maxPrice: maxNum > 0 && maxNum < 150000 ? String(maxNum) : undefined,
    });
  }

  const sliderPercent = Math.min(
    100,
    Math.max(0, Math.round((Number(maxPrice || 150000) / 150000) * 100))
  );

  return (
    <aside className="space-y-4 lg:col-span-3">
      {/* Top Filter Header Card */}
      <div className="flex items-center justify-between rounded-2xl border border-gray-200/90 bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#121619]">
          <Filter className="h-4 w-4 text-[#1A5DA7]" />
          <span>Filter</span>
        </div>
        <Link
          href="/shop"
          className="rounded-lg border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700 transition-colors hover:border-[#86bc42] hover:bg-[#86bc42] hover:text-white"
        >
          Reset
        </Link>
      </div>

      {/* Main Filter Card */}
      <div className="divide-y divide-gray-100 rounded-2xl border border-gray-200/90 bg-white p-4 shadow-xs">
        {/* Search inside category/shop */}
        <form onSubmit={handleSearchSubmit} className="pb-4">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-gray-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder={
                activeCategoryName
                  ? `Search in ${activeCategoryName}...`
                  : "Search machines, SKU..."
              }
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2 pr-14 pl-8 text-xs text-gray-900 placeholder-gray-400 focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="absolute right-1.5 rounded-lg bg-[#1A5DA7] px-2.5 py-1 text-[10px] font-bold text-white hover:bg-[#86bc42]"
            >
              Go
            </button>
          </div>
        </form>

        {/* PRICE Section */}
        <div className="py-4">
          <button
            type="button"
            onClick={() => setOpenPrice((v) => !v)}
            className="flex w-full items-center justify-between text-xs font-extrabold tracking-wider text-[#121619] uppercase"
          >
            <span>Price (BDT ৳)</span>
            {openPrice ? (
              <ChevronUp className="h-4 w-4 text-gray-500" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gray-500" />
            )}
          </button>

          {openPrice && (
            <form onSubmit={handlePriceApply} className="mt-3.5 space-y-3">
              <input
                type="range"
                min={0}
                max={150000}
                step={500}
                value={Math.min(150000, Number(maxPrice || 150000))}
                onChange={(e) => setMaxPrice(e.target.value)}
                style={{
                  background: `linear-gradient(to right, #1A5DA7 0%, #86bc42 ${sliderPercent}%, #e5e7eb ${sliderPercent}%, #e5e7eb 100%)`,
                }}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-[#1A5DA7]"
              />

              <div className="flex items-center gap-2">
                <div className="flex-1">
                  <label className="mb-1 block text-[11px] font-medium text-gray-500">
                    Min Price
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 bg-gray-100 px-2.5 py-1.5 text-center text-xs font-bold text-gray-900 focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
                  />
                </div>
                <span className="mt-5 text-gray-400">&ndash;</span>
                <div className="flex-1">
                  <label className="mb-1 block text-[11px] font-medium text-gray-500">
                    Max Price
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 bg-gray-100 px-2.5 py-1.5 text-center text-xs font-bold text-gray-900 focus:border-[#1A5DA7] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] py-2 text-xs font-bold text-white shadow-xs transition-opacity hover:opacity-95"
              >
                Apply Price
              </button>
            </form>
          )}
        </div>

        {/* AVAILABILITY & OFFERS Section */}
        <div className="py-4">
          <button
            type="button"
            onClick={() => setOpenAvail((v) => !v)}
            className="flex w-full items-center justify-between text-xs font-extrabold tracking-wider text-[#121619] uppercase"
          >
            <span>Availability &amp; Offers</span>
            {openAvail ? (
              <ChevronUp className="h-4 w-4 text-gray-500" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gray-500" />
            )}
          </button>

          {openAvail && (
            <div className="mt-3 space-y-2 text-xs">
              <label className="flex cursor-pointer items-center gap-2.5 font-medium text-gray-700 hover:text-[#1A5DA7]">
                <input
                  type="checkbox"
                  checked={activeInStock}
                  onChange={(e) =>
                    navigateWithParams({
                      inStock: e.target.checked ? "1" : undefined,
                    })
                  }
                  className="h-4 w-4 rounded border-gray-300 accent-[#86bc42]"
                />
                <span>In Stock Only</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2.5 font-medium text-gray-700 hover:text-[#1A5DA7]">
                <input
                  type="checkbox"
                  checked={activeOnSale}
                  onChange={(e) =>
                    navigateWithParams({
                      onSale: e.target.checked ? "1" : undefined,
                    })
                  }
                  className="h-4 w-4 rounded border-gray-300 accent-[#1A5DA7]"
                />
                <span>Special Offers / On Sale</span>
              </label>
            </div>
          )}
        </div>

        {/* RATING Section */}
        <div className="py-4">
          <button
            type="button"
            onClick={() => setOpenRating((v) => !v)}
            className="flex w-full items-center justify-between text-xs font-extrabold tracking-wider text-[#121619] uppercase"
          >
            <span>Rating</span>
            {openRating ? (
              <ChevronUp className="h-4 w-4 text-gray-500" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gray-500" />
            )}
          </button>

          {openRating && (
            <div className="mt-3 space-y-2 text-xs">
              {[5, 4, 3, 2, 1].map((stars) => {
                const checked = activeMinRating === String(stars);
                return (
                  <label
                    key={stars}
                    className={`flex cursor-pointer items-center gap-2.5 font-medium transition-colors ${
                      checked
                        ? "font-bold text-[#1A5DA7]"
                        : "text-gray-700 hover:text-[#1A5DA7]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        navigateWithParams({
                          minRating: checked ? undefined : String(stars),
                        })
                      }
                      className="h-4 w-4 rounded border-gray-300 accent-[#1A5DA7]"
                    />
                    <span className="flex items-center gap-1">
                      <span className="flex items-center">
                        {Array.from({ length: stars }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-3 w-3 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </span>
                      <span>
                        {stars} {stars === 1 ? "Star" : "Stars"} &amp; Up
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>

        {/* CATEGORIES & BRANDS Section */}
        <div className="pt-4">
          <button
            type="button"
            onClick={() => setOpenCats((v) => !v)}
            className="flex w-full items-center justify-between text-xs font-extrabold tracking-wider text-[#121619] uppercase"
          >
            <span>Categories</span>
            {openCats ? (
              <ChevronUp className="h-4 w-4 text-gray-500" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gray-500" />
            )}
          </button>

          {openCats && (
            <ul className="mt-3 space-y-1 text-xs">
              <li>
                <Link
                  href="/shop"
                  className={`block rounded-xl px-3 py-2 font-semibold transition-colors ${
                    !activeCategory && !activeSearch
                      ? "bg-gradient-to-r from-[#1A5DA7]/10 to-[#86bc42]/15 font-bold text-[#1A5DA7]"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  All Machines &amp; Parts
                </Link>
              </li>
              {categories.map((cat) => {
                const catVal = String(cat.id > 1000 ? cat.id : cat.slug);
                const isActive = activeCategory === catVal;
                return (
                  <li key={cat.id}>
                    <Link
                      href={`/shop?category=${encodeURIComponent(catVal)}`}
                      className={`flex items-center justify-between rounded-xl px-3 py-2 transition-colors ${
                        isActive
                          ? "bg-gradient-to-r from-[#1A5DA7]/10 to-[#86bc42]/15 font-bold text-[#1A5DA7]"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span>{cat.name}</span>
                      {typeof cat.count === "number" && (
                        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-500">
                          {cat.count}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* BRANDS Section */}
        <div className="pt-4">
          <button
            type="button"
            onClick={() => setOpenBrands((v) => !v)}
            className="flex w-full items-center justify-between text-xs font-extrabold tracking-wider text-[#121619] uppercase"
          >
            <span>Brands</span>
            {openBrands ? (
              <ChevronUp className="h-4 w-4 text-gray-500" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gray-500" />
            )}
          </button>

          {openBrands && (
            <ul className="mt-3 space-y-1 text-xs">
              {[
                "JUKI",
                "YAMATO",
                "EFATECH",
                "NAOMOTO",
                "WEISHI",
                "HASHIMA",
                "EASTMAN",
                "RACING",
                "SIRUBA",
                "MERROW",
                "SUPREME",
                "HO-HSING",
                "INVENTEX",
                "CNDING",
                "GBOS LASER",
                "MKJ",
                "NISHO",
                "SICAMA",
                "GOANG LIH",
              ].map((brand) => {
                const isActive =
                  activeSearch.trim().toUpperCase() === brand.toUpperCase();
                return (
                  <li key={brand}>
                    <Link
                      href={`/shop?search=${encodeURIComponent(brand)}`}
                      className={`block rounded-xl px-3 py-2 transition-colors ${
                        isActive
                          ? "bg-gradient-to-r from-[#1A5DA7]/10 to-[#86bc42]/15 font-bold text-[#1A5DA7]"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {brand}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </aside>
  );
}
