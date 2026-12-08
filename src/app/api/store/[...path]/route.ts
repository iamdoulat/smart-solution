import { NextRequest, NextResponse } from "next/server";

const WP_URL =
  process.env.NEXT_PUBLIC_WP_URL?.replace(/\/$/, "") ||
  "https://smartsolution-bd.com";

const ALLOWED_PREFIXES = ["cart", "checkout"];

async function proxyStoreRequest(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  const joined = path.join("/");

  if (!ALLOWED_PREFIXES.some((prefix) => joined === prefix || joined.startsWith(`${prefix}/`))) {
    return NextResponse.json({ message: "Invalid Store API path" }, { status: 400 });
  }

  const targetUrl = `${WP_URL}/wp-json/wc/store/v1/${joined}${req.nextUrl.search}`;

  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  const cartToken = req.cookies.get("ss_cart_token")?.value;
  const wcNonce = req.cookies.get("ss_wc_nonce")?.value;
  if (cartToken) headers["Cart-Token"] = cartToken;
  if (wcNonce) headers["Nonce"] = wcNonce;

  let body: string | undefined;
  if (req.method !== "GET" && req.method !== "HEAD") {
    headers["Content-Type"] = "application/json";
    body = await req.text();
  }

  try {
    const wpRes = await fetch(targetUrl, {
      method: req.method,
      headers,
      body,
      cache: "no-store",
    });

    const responseText = await wpRes.text();
    let json: unknown;
    try {
      json = JSON.parse(responseText);
    } catch {
      json = { raw: responseText };
    }

    const res = NextResponse.json(json, { status: wpRes.status });

    const nextCartToken = wpRes.headers.get("Cart-Token");
    const nextNonce = wpRes.headers.get("Nonce");

    if (nextCartToken) {
      res.cookies.set("ss_cart_token", nextCartToken, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
    }
    if (nextNonce) {
      res.cookies.set("ss_wc_nonce", nextNonce, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24,
      });
    }

    return res;
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to reach WordPress Store API", error: String(error) },
      { status: 502 }
    );
  }
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyStoreRequest(req, context);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyStoreRequest(req, context);
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyStoreRequest(req, context);
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyStoreRequest(req, context);
}
