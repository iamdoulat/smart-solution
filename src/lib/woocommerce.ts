import { cacheLife } from "next/cache";
import type { Product, ProductCategory } from "./types";
import { parseStoreMinorPrice } from "./format";

const WP_URL =
  process.env.NEXT_PUBLIC_WP_URL?.replace(/\/$/, "") ||
  "https://smartsolution-bd.com";
const WC_KEY = process.env.WC_CONSUMER_KEY?.trim() || "";
const WC_SECRET = process.env.WC_CONSUMER_SECRET?.trim() || "";

export function hasWcRestKeys(): boolean {
  return Boolean(WC_KEY && WC_SECRET);
}

// Fallback brand/machine categories reflecting Smart Solution's catalog when wc/v3 keys aren't set yet
export const DEFAULT_CATEGORIES: ProductCategory[] = [
  { id: 101, name: "JUKI", slug: "juki", count: 42 },
  { id: 102, name: "YAMATO", slug: "yamato", count: 38 },
  { id: 103, name: "Servo Motors", slug: "servo-motors", count: 16 },
  { id: 104, name: "Fusing Machines", slug: "fusing-machines", count: 12 },
  { id: 105, name: "Cutting Machines", slug: "cutting-machines", count: 14 },
  { id: 106, name: "Knives & Loopers", slug: "knives-loopers", count: 65 },
  { id: 107, name: "Needle & Feed Dogs", slug: "needle-feed-dogs", count: 54 },
  { id: 108, name: "Racing & Pegasus", slug: "racing-pegasus", count: 22 },
];

interface RawStoreProduct {
  id: number;
  name: string;
  slug: string;
  sku?: string;
  type?: string;
  short_description?: string;
  description?: string;
  on_sale?: boolean;
  prices?: {
    price?: string;
    regular_price?: string;
    sale_price?: string;
    currency_symbol?: string;
    currency_code?: string;
    currency_minor_unit?: number;
  };
  is_in_stock?: boolean;
  is_purchasable?: boolean;
  average_rating?: string;
  review_count?: number;
  images?: { id: number; src: string; thumbnail?: string; alt?: string; name?: string }[];
  categories?: { id: number; name: string; slug: string }[];
  brands?: { id: number; name: string; slug: string }[];
  attributes?: { name: string; terms?: { name: string }[] }[];
  formatted_weight?: string;
  formatted_dimensions?: string;
  permalink?: string;
}

interface RawV3Product {
  id: number;
  name: string;
  slug: string;
  sku?: string;
  type?: string;
  short_description?: string;
  description?: string;
  on_sale?: boolean;
  featured?: boolean;
  price?: string;
  regular_price?: string;
  sale_price?: string;
  stock_status?: string;
  purchasable?: boolean;
  average_rating?: string;
  rating_count?: number;
  images?: { id: number; src: string; alt?: string; name?: string }[];
  categories?: { id: number; name: string; slug: string }[];
  attributes?: { name: string; options?: string[] }[];
  weight?: string;
  dimensions?: { length?: string; width?: string; height?: string };
  permalink?: string;
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function normalizeStoreProduct(p: RawStoreProduct): Product {
  const minor = p.prices?.currency_minor_unit ?? 2;
  const price = parseStoreMinorPrice(p.prices?.price, minor);
  const regularPrice = parseStoreMinorPrice(p.prices?.regular_price, minor) || price;
  const saleVal = p.prices?.sale_price
    ? parseStoreMinorPrice(p.prices.sale_price, minor)
    : null;

  return {
    id: p.id,
    name: decodeHtmlEntities(p.name),
    slug: p.slug,
    sku: p.sku || "",
    type: p.type || "simple",
    shortDescription: p.short_description || "",
    description: p.description || "",
    price,
    regularPrice,
    salePrice: p.on_sale && saleVal && saleVal < regularPrice ? saleVal : null,
    onSale: Boolean(p.on_sale && saleVal && saleVal < regularPrice),
    currencySymbol: p.prices?.currency_symbol?.trim() || "৳",
    currencyCode: p.prices?.currency_code || "BDT",
    inStock: p.is_in_stock ?? true,
    stockStatus: p.is_in_stock ? "instock" : "outofstock",
    averageRating: Number(p.average_rating || 0),
    reviewCount: p.review_count || 0,
    images: (p.images || []).map((img) => ({
      id: img.id,
      src: img.src,
      thumbnail: img.thumbnail || img.src,
      alt: img.alt || p.name,
      name: img.name,
    })),
    categories: p.categories || [],
    brands: p.brands || [],
    attributes: (p.attributes || []).map((a) => ({
      name: decodeHtmlEntities(a.name),
      options: (a.terms || []).map((t) => decodeHtmlEntities(t.name)),
    })),
    weight: p.formatted_weight || "",
    dimensions: p.formatted_dimensions || "",
    permalink: p.permalink || `${WP_URL}/product/${p.slug}/`,
    isPurchasable: Boolean(p.is_purchasable && price > 0),
  };
}

function normalizeV3Product(p: RawV3Product): Product {
  const price = Number(p.price || 0);
  const regularPrice = Number(p.regular_price || price || 0);
  const saleVal = p.sale_price ? Number(p.sale_price) : null;

  return {
    id: p.id,
    name: decodeHtmlEntities(p.name),
    slug: p.slug,
    sku: p.sku || "",
    type: p.type || "simple",
    shortDescription: p.short_description || "",
    description: p.description || "",
    price,
    regularPrice,
    salePrice: p.on_sale && saleVal && saleVal < regularPrice ? saleVal : null,
    onSale: Boolean(p.on_sale && saleVal && saleVal < regularPrice),
    currencySymbol: "৳",
    currencyCode: "BDT",
    inStock: p.stock_status !== "outofstock",
    stockStatus: p.stock_status || "instock",
    averageRating: Number(p.average_rating || 0),
    reviewCount: p.rating_count || 0,
    images: (p.images || []).map((img) => ({
      id: img.id,
      src: img.src,
      thumbnail: img.src,
      alt: img.alt || p.name,
      name: img.name,
    })),
    categories: p.categories || [],
    attributes: (p.attributes || []).map((a) => ({
      name: decodeHtmlEntities(a.name),
      options: a.options || [],
    })),
    weight: p.weight ? `${p.weight} kg` : "",
    dimensions:
      p.dimensions &&
      (p.dimensions.length || p.dimensions.width || p.dimensions.height)
        ? `${p.dimensions.length || "-"} × ${p.dimensions.width || "-"} × ${
            p.dimensions.height || "-"
          } cm`
        : "",
    permalink: p.permalink || `${WP_URL}/product/${p.slug}/`,
    featured: Boolean(p.featured),
    isPurchasable: Boolean((p.purchasable ?? true) && price > 0),
  };
}

function getWcAuthHeaders(): Record<string, string> {
  if (!hasWcRestKeys()) return {};
  const token = Buffer.from(`${WC_KEY}:${WC_SECRET}`).toString("base64");
  return { Authorization: `Basic ${token}` };
}

export interface ProductQueryOptions {
  page?: number;
  perPage?: number;
  search?: string;
  category?: string;
  featured?: boolean;
  onSale?: boolean;
  inStock?: boolean;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  orderBy?: "date" | "price" | "popularity" | "rating" | "title";
  order?: "asc" | "desc";
}

const SLUG_SEARCH_MAP: Record<string, string> = {
  juki: "JUKI",
  yamato: "YAMATO",
  "servo-motors": "Servo",
  "fusing-machines": "Fusing",
  "cutting-machines": "Cutter",
  "knives-loopers": "Knife",
  "needle-feed-dogs": "Needle",
  "racing-pegasus": "Racing",
};

export async function getProducts(
  options: ProductQueryOptions = {}
): Promise<{ products: Product[]; total: number; totalPages: number }> {
  "use cache";
  cacheLife("minutes");

  const {
    page = 1,
    perPage = 12,
    search = "",
    category = "",
    featured,
    onSale,
    inStock,
    minPrice,
    maxPrice,
    minRating,
    orderBy = "date",
    order = "desc",
  } = options;

  const isNumericCategory = Boolean(category && /^\d+$/.test(category));
  const slugFallbackKeyword =
    category && !isNumericCategory
      ? SLUG_SEARCH_MAP[category.toLowerCase()] || category.replace(/-/g, " ")
      : "";
  const effectiveSearch = [search, slugFallbackKeyword]
    .filter(Boolean)
    .join(" ")
    .trim();

  try {
    if (hasWcRestKeys()) {
      const params = new URLSearchParams({
        page: String(page),
        per_page: String(perPage),
        status: "publish",
        orderby: orderBy,
        order,
      });
      if (effectiveSearch) params.set("search", effectiveSearch);
      if (isNumericCategory) params.set("category", category);
      if (featured) params.set("featured", "true");
      if (onSale) params.set("on_sale", "true");
      if (inStock) params.set("stock_status", "instock");
      if (minPrice !== undefined && minPrice > 0)
        params.set("min_price", String(minPrice));
      if (maxPrice !== undefined && maxPrice > 0)
        params.set("max_price", String(maxPrice));

      const res = await fetch(`${WP_URL}/wp-json/wc/v3/products?${params}`, {
        headers: {
          ...getWcAuthHeaders(),
          Accept: "application/json",
        },
      });
      if (res.ok) {
        const data: RawV3Product[] = await res.json();
        let products = data.map(normalizeV3Product);
        if (minRating && minRating > 0) {
          products = products.filter((p) => p.averageRating >= minRating);
        }
        const total = Number(res.headers.get("X-WP-Total") || products.length);
        const totalPages = Number(res.headers.get("X-WP-TotalPages") || 1);
        return {
          products,
          total,
          totalPages,
        };
      }
    }

    // Fallback to public WooCommerce Store API v1
    const params = new URLSearchParams({
      page: String(page),
      per_page: String(perPage),
      orderby: orderBy === "popularity" ? "popularity" : orderBy,
      order,
    });
    if (effectiveSearch) params.set("search", effectiveSearch);
    if (isNumericCategory) params.set("category", category);
    if (featured) params.set("featured", "true");
    if (onSale) params.set("on_sale", "true");
    if (inStock) params.set("stock_status", "instock");
    if (minPrice !== undefined && minPrice > 0)
      params.set("min_price", String(Math.round(minPrice * 100)));
    if (maxPrice !== undefined && maxPrice > 0)
      params.set("max_price", String(Math.round(maxPrice * 100)));

    const res = await fetch(`${WP_URL}/wp-json/wc/store/v1/products?${params}`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      return { products: [], total: 0, totalPages: 1 };
    }
    const data: RawStoreProduct[] = await res.json();
    let products = data.map(normalizeStoreProduct);
    if (minRating && minRating > 0) {
      products = products.filter((p) => p.averageRating >= minRating);
    }
    const total = Number(res.headers.get("X-WP-Total") || products.length);
    const totalPages = Number(res.headers.get("X-WP-TotalPages") || 1);

    return { products, total, totalPages };
  } catch {
    return { products: [], total: 0, totalPages: 1 };
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  "use cache";
  cacheLife("minutes");

  try {
    if (hasWcRestKeys()) {
      const res = await fetch(
        `${WP_URL}/wp-json/wc/v3/products?slug=${encodeURIComponent(slug)}`,
        {
          headers: { ...getWcAuthHeaders(), Accept: "application/json" },
        }
      );
      if (res.ok) {
        const data: RawV3Product[] = await res.json();
        if (data[0]) return normalizeV3Product(data[0]);
      }
    }

    const res = await fetch(
      `${WP_URL}/wp-json/wc/store/v1/products?slug=${encodeURIComponent(slug)}`,
      { headers: { Accept: "application/json" } }
    );
    if (res.ok) {
      const data: RawStoreProduct[] = await res.json();
      if (data[0]) return normalizeStoreProduct(data[0]);
    }

    // Try numeric ID if slug is numeric
    if (/^\d+$/.test(slug)) {
      const byId = await fetch(`${WP_URL}/wp-json/wc/store/v1/products/${slug}`, {
        headers: { Accept: "application/json" },
      });
      if (byId.ok) {
        const item: RawStoreProduct = await byId.json();
        return normalizeStoreProduct(item);
      }
    }

    return null;
  } catch {
    return null;
  }
}

export async function getCategories(): Promise<ProductCategory[]> {
  "use cache";
  cacheLife("hours");

  try {
    if (hasWcRestKeys()) {
      const res = await fetch(
        `${WP_URL}/wp-json/wc/v3/products/categories?per_page=100&hide_empty=false`,
        {
          headers: { ...getWcAuthHeaders(), Accept: "application/json" },
        }
      );
      if (res.ok) {
        const cats: {
          id: number;
          name: string;
          slug: string;
          parent: number;
          count: number;
          description: string;
          image?: { src: string } | null;
        }[] = await res.json();
        if (cats.length > 0) {
          return cats.map((c) => ({
            id: c.id,
            name: decodeHtmlEntities(c.name),
            slug: c.slug,
            parent: c.parent,
            count: c.count,
            description: c.description,
            image: c.image?.src || null,
          }));
        }
      }
    }

    const res = await fetch(
      `${WP_URL}/wp-json/wc/store/v1/products/categories?per_page=50`,
      { headers: { Accept: "application/json" } }
    );
    if (res.ok) {
      const cats: {
        id: number;
        name: string;
        slug: string;
        parent?: number;
        count?: number;
        description?: string;
        image?: { src: string } | null;
      }[] = await res.json();
      if (cats.length > 0) {
        return cats.map((c) => ({
          id: c.id,
          name: decodeHtmlEntities(c.name),
          slug: c.slug,
          parent: c.parent,
          count: c.count,
          description: c.description,
          image: c.image?.src || null,
        }));
      }
    }
  } catch {
    // Fall back to curated industrial sewing categories
  }

  return DEFAULT_CATEGORIES;
}
