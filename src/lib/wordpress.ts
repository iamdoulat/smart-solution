import { cacheLife } from "next/cache";
import type { WPPage, WPPost } from "./types";

const WP_URL =
  process.env.NEXT_PUBLIC_WP_URL?.replace(/\/$/, "") ||
  "https://smartsolution-bd.com";

function stripHtmlAndDecode(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\[\.\.\.\]|\[&hellip;\]/g, "...")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanWPShortcodes(html: string): string {
  return html
    .replace(/&#8220;|&#8221;|&#8243;|&ldquo;|&rdquo;/g, '"')
    .replace(/&#8216;|&#8217;|&#8242;|&lsquo;|&rsquo;/g, "'")
    .replace(
      /\[vc_custom_heading[^\]]*text="([^"]+)"[^\]]*\]/gi,
      "<h2>$1</h2>"
    )
    .replace(
      /\[vc_toggle[^\]]*title="([^"]+)"[^\]]*\]([\s\S]*?)\[\/vc_toggle\]/gi,
      "<details><summary>$1</summary><div>$2</div></details>"
    )
    .replace(/\[\/?(?:vc_|contact-form-7|ultimate_)[^\]]*\]/gi, "")
    .replace(/<p>\s*(?:&nbsp;|\u00a0|\s|<span[^>]*>\s*<\/span>)*<\/p>/gi, "")
    .trim();
}

export async function getWPPageBySlug(slug: string): Promise<WPPage | null> {
  "use cache";
  cacheLife("minutes");

  return fetchWPPageBySlug(slug, false);
}

export async function getLiveWPPageBySlug(
  slug: string
): Promise<WPPage | null> {
  return fetchWPPageBySlug(slug, true);
}

async function fetchWPPageBySlug(
  slug: string,
  noStore: boolean
): Promise<WPPage | null> {
  try {
    const res = await fetch(
      `${WP_URL}/wp-json/wp/v2/pages?slug=${encodeURIComponent(slug)}&_fields=id,slug,title,content,excerpt`,
      {
        headers: { Accept: "application/json" },
        ...(noStore ? { cache: "no-store" as const } : {}),
      }
    );
    if (!res.ok) return null;
    const data: {
      id: number;
      slug: string;
      title: { rendered: string };
      content: { rendered: string };
      excerpt: { rendered: string };
    }[] = await res.json();
    if (!data[0]) return null;

    return {
      id: data[0].id,
      slug: data[0].slug,
      title: data[0].title.rendered,
      content: cleanWPShortcodes(data[0].content.rendered),
      excerpt: cleanWPShortcodes(data[0].excerpt.rendered),
    };
  } catch {
    return null;
  }
}

interface RawWPPost {
  id: number;
  slug: string;
  date: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  _embedded?: {
    "wp:featuredmedia"?: { source_url?: string }[];
    author?: { name?: string }[];
  };
}

function normalizePost(p: RawWPPost): WPPost {
  const rawAuthor = p._embedded?.author?.[0]?.name?.trim();
  const formattedDate = new Date(p.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return {
    id: p.id,
    slug: p.slug,
    title: stripHtmlAndDecode(p.title.rendered),
    excerpt: stripHtmlAndDecode(p.excerpt.rendered),
    content: p.content.rendered,
    date: formattedDate,
    featuredImage: p._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "",
    authorName: rawAuthor || "Smart Solution",
  };
}

export async function getLatestPosts(perPage = 3): Promise<WPPost[]> {
  "use cache";
  cacheLife("hours");

  try {
    const res = await fetch(
      `${WP_URL}/wp-json/wp/v2/posts?_embed&per_page=${perPage}&orderby=date&order=desc`,
      { headers: { Accept: "application/json" } }
    );
    if (!res.ok) return [];
    const data: RawWPPost[] = await res.json();
    return data.map(normalizePost);
  } catch {
    return [];
  }
}

export async function getAllPosts(
  page = 1,
  perPage = 12
): Promise<{ posts: WPPost[]; total: number; totalPages: number }> {
  "use cache";
  cacheLife("hours");

  try {
    const res = await fetch(
      `${WP_URL}/wp-json/wp/v2/posts?_embed&page=${page}&per_page=${perPage}&orderby=date&order=desc`,
      { headers: { Accept: "application/json" } }
    );
    if (!res.ok) return { posts: [], total: 0, totalPages: 1 };
    const data: RawWPPost[] = await res.json();
    const total = Number(res.headers.get("X-WP-Total") || data.length);
    const totalPages = Number(res.headers.get("X-WP-TotalPages") || 1);
    return {
      posts: data.map(normalizePost),
      total,
      totalPages,
    };
  } catch {
    return { posts: [], total: 0, totalPages: 1 };
  }
}

export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  "use cache";
  cacheLife("hours");

  try {
    const res = await fetch(
      `${WP_URL}/wp-json/wp/v2/posts?_embed&slug=${encodeURIComponent(slug)}`,
      { headers: { Accept: "application/json" } }
    );
    if (!res.ok) return null;
    const data: RawWPPost[] = await res.json();
    if (!data[0]) return null;
    return normalizePost(data[0]);
  } catch {
    return null;
  }
}
