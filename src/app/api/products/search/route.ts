import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/woocommerce";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim() || "";

  if (q.length < 2) {
    return NextResponse.json({ products: [], total: 0 });
  }

  try {
    const { products, total } = await getProducts({
      search: q,
      perPage: 6,
      page: 1,
    });

    return NextResponse.json({
      products: products.map((p) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        sku: p.sku,
        price: p.price,
        inStock: p.inStock,
        image: p.images[0]?.thumbnail || p.images[0]?.src || "",
      })),
      total,
    });
  } catch {
    return NextResponse.json({ products: [], total: 0 }, { status: 500 });
  }
}
