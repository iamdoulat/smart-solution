import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shop Industrial Sewing Machines & Spare Parts",
  description:
    "Browse industrial sewing machines, servo motors, fusing belts, knives, loopers, and genuine OEM spare parts for JUKI, YAMATO, EFATECH, NAOMOTO, and WEISHI in Bangladesh.",
  alternates: { canonical: "/shop" },
  openGraph: {
    type: "website",
    url: "https://smartsolution-bd.com/shop",
    title: "Shop Industrial Sewing Machines & Spare Parts",
    description:
      "Browse industrial sewing machines, servo motors, fusing belts, knives, loopers, and genuine OEM spare parts in Bangladesh.",
  },
};
import { SlidersHorizontal } from "lucide-react";
import { getCategories, getProducts } from "@/lib/woocommerce";
import { ProductCard } from "@/components/ProductCard";
import { ShopFiltersSidebar } from "@/components/ShopFiltersSidebar";

interface ShopSearchParams {
  page?: string;
  search?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  minRating?: string;
  inStock?: string;
  onSale?: string;
  orderBy?: string;
  order?: string;
}

async function ShopResults({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<ShopSearchParams>;
}) {
  const sp = await searchParamsPromise;
  const page = Math.max(1, Number(sp.page || 1));
  const search = sp.search || "";
  const category = sp.category || "";
  const minPrice = sp.minPrice ? Number(sp.minPrice) : undefined;
  const maxPrice = sp.maxPrice ? Number(sp.maxPrice) : undefined;
  const minRating = sp.minRating ? Number(sp.minRating) : undefined;
  const inStock = sp.inStock === "1";
  const onSale = sp.onSale === "1";
  const orderBy =
    (sp.orderBy as "date" | "price" | "popularity" | "rating" | "title") ||
    "date";
  const order = (sp.order as "asc" | "desc") || "desc";

  const [categories, { products, total, totalPages }] = await Promise.all([
    getCategories(),
    getProducts({
      page,
      perPage: 16,
      search,
      category,
      minPrice,
      maxPrice,
      minRating,
      inStock,
      onSale,
      orderBy,
      order,
    }),
  ]);

  const activeCategoryName =
    categories.find((c) => String(c.id > 1000 ? c.id : c.slug) === category)
      ?.name || category;

  function buildUrl(overrides: Record<string, string | number | undefined>) {
    const params = new URLSearchParams();
    const next = {
      search,
      category,
      minPrice: sp.minPrice,
      maxPrice: sp.maxPrice,
      minRating: sp.minRating,
      inStock: sp.inStock,
      onSale: sp.onSale,
      orderBy,
      order,
      page: String(page),
      ...overrides,
    };
    Object.entries(next).forEach(([k, v]) => {
      if (v !== undefined && v !== "" && !(k === "page" && v === "1")) {
        params.set(k, String(v));
      }
    });
    const qs = params.toString();
    return qs ? `/shop?${qs}` : "/shop";
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-gray-200/80 bg-white px-5 py-4 shadow-xs sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold text-[#121619] sm:text-2xl">
            {search
              ? `Search results for "${search}"`
              : category
              ? `Category: ${activeCategoryName}`
              : "All Machines & Spare Parts"}
          </h1>
          <p className="text-xs text-gray-500 sm:text-sm">
            Showing {products.length} of {total} products
          </p>
        </div>

        {/* Sort Links */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="flex items-center gap-1 text-gray-500">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Sort:
          </span>
          {[
            { label: "Latest", orderBy: "date", order: "desc" },
            { label: "Popular", orderBy: "popularity", order: "desc" },
            { label: "Price: Low to High", orderBy: "price", order: "asc" },
            { label: "Price: High to Low", orderBy: "price", order: "desc" },
          ].map((opt) => {
            const active = orderBy === opt.orderBy && order === opt.order;
            return (
              <Link
                key={opt.label}
                href={buildUrl({
                  orderBy: opt.orderBy,
                  order: opt.order,
                  page: 1,
                })}
                className={`rounded-full border px-3.5 py-1.5 transition-colors ${
                  active
                    ? "border-transparent bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] text-white shadow-xs"
                    : "border-gray-200 bg-white text-gray-700 hover:border-[#1A5DA7] hover:text-[#1A5DA7]"
                }`}
              >
                {opt.label}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Advanced Filter Sidebar */}
        <ShopFiltersSidebar
          categories={categories}
          activeCategory={category}
          activeSearch={search}
          activeMinPrice={sp.minPrice || ""}
          activeMaxPrice={sp.maxPrice || ""}
          activeMinRating={sp.minRating || ""}
          activeInStock={inStock}
          activeOnSale={onSale}
          activeOrderBy={orderBy}
          activeOrder={order}
        />

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {products.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center shadow-xs">
              <p className="text-lg font-bold text-gray-800">
                No products found
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Try clearing your filters or searching for another machine or
                part number.
              </p>
              <Link
                href="/shop"
                className="mt-5 inline-block rounded-xl bg-gradient-to-r from-[#1A5DA7] to-[#86bc42] px-5 py-2.5 text-sm font-bold text-white"
              >
                Reset Filters
              </Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  {page > 1 && (
                    <Link
                      href={buildUrl({ page: page - 1 })}
                      className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-[#1A5DA7]"
                    >
                      Previous
                    </Link>
                  )}
                  <span className="px-3 text-sm font-medium text-gray-600">
                    Page {page} of {totalPages}
                  </span>
                  {page < totalPages && (
                    <Link
                      href={buildUrl({ page: page + 1 })}
                      className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-[#1A5DA7]"
                    >
                      Next
                    </Link>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<ShopSearchParams>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-xl bg-gray-200"
              />
            ))}
          </div>
        </div>
      }
    >
      <ShopResults searchParamsPromise={searchParams} />
    </Suspense>
  );
}
