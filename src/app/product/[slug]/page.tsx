import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { getProductBySlug, getProducts } from "@/lib/woocommerce";
import { ProductDetailView } from "@/components/ProductDetailView";
import { ProductCard } from "@/components/ProductCard";

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  const desc =
    stripHtml(product.shortDescription || product.description || "").slice(0, 160) ||
    `Buy ${product.name} from Smart Solution Bangladesh.`;
  const image = product.images?.[0]?.src;

  return {
    title: product.name,
    description: desc,
    alternates: { canonical: `/product/${slug}` },
    openGraph: {
      type: "website",
      url: `https://smartsolution-bd.com/product/${slug}`,
      title: product.name,
      description: desc,
      ...(image ? { images: [{ url: image, alt: product.name }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: desc,
      ...(image ? { images: [image] } : {}),
    },
  };
}

async function ProductDetailContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedRes = await getProducts({ perPage: 6, orderBy: "popularity" });
  const related = relatedRes.products
    .filter((p) => p.id !== product.id)
    .slice(0, 5);

  const primaryCat = product.categories[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-20">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-[#1A5DA7]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/shop" className="hover:text-[#1A5DA7]">
          Shop
        </Link>
        {primaryCat && (
          <>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href={`/shop?category=${encodeURIComponent(primaryCat.slug)}`}
              className="hover:text-[#1A5DA7]"
            >
              {primaryCat.name}
            </Link>
          </>
        )}
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="line-clamp-1 font-semibold text-gray-800">
          {product.name}
        </span>
      </nav>

      {/* Main 3-Column Product Detail + Tabs + Sticky Bar */}
      <ProductDetailView product={product} />

      {/* Related Machines & Parts */}
      {related.length > 0 && (
        <section className="mt-12">
          <div className="mb-6 flex items-center justify-between rounded-2xl border border-gray-200/80 bg-white px-5 py-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
            <div className="flex items-center gap-2.5">
              <span className="h-5 w-1.5 rounded-full bg-gradient-to-b from-[#1A5DA7] to-[#86bc42]" />
              <h2 className="text-lg font-extrabold tracking-tight text-[#121619] sm:text-xl">
                Related Machines &amp; Parts
              </h2>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#1A5DA7]/30 bg-white px-4 py-1.5 text-xs font-bold text-[#1A5DA7] transition-all hover:border-[#86bc42] hover:bg-[#1A5DA7] hover:text-white"
            >
              <span>See All</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="h-[32rem] animate-pulse rounded-2xl bg-gray-200" />
        </div>
      }
    >
      <ProductDetailContent paramsPromise={params} />
    </Suspense>
  );
}
