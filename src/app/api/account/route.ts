import { NextRequest, NextResponse } from "next/server";

const BASE_URL = (
  process.env.WC_API_BASE_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://smartsolution-bd.com"
).replace(/\/+$/, "");

function getWcAuthHeaders(): Record<string, string> {
  const key = process.env.WC_CONSUMER_KEY || "";
  const secret = process.env.WC_CONSUMER_SECRET || "";
  const token = Buffer.from(`${key}:${secret}`).toString("base64");
  return {
    Authorization: `Basic ${token}`,
    "Content-Type": "application/json",
  };
}

async function fetchCustomerOrders(customerId: number) {
  const res = await fetch(
    `${BASE_URL}/wp-json/wc/v3/orders?customer=${customerId}&per_page=20&orderby=date&order=desc`,
    { headers: getWcAuthHeaders(), cache: "no-store" }
  );
  if (!res.ok) return [];
  return res.json();
}

export async function GET(req: NextRequest) {
  const customerId = req.nextUrl.searchParams.get("customerId");
  if (!customerId) {
    return NextResponse.json({ error: "customerId is required" }, { status: 400 });
  }

  try {
    const res = await fetch(`${BASE_URL}/wp-json/wc/v3/customers/${customerId}`, {
      headers: getWcAuthHeaders(),
      cache: "no-store",
    });
    if (!res.ok) {
      return NextResponse.json({ error: "Customer not found" }, { status: 404 });
    }
    const customer = await res.json();
    const orders = await fetchCustomerOrders(customer.id);
    return NextResponse.json({ customer, orders });
  } catch {
    return NextResponse.json({ error: "Failed to load account" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = body?.action;

    if (action === "login") {
      const email = String(body?.email || "").trim().toLowerCase();
      if (!email) {
        return NextResponse.json({ error: "Email is required" }, { status: 400 });
      }
      const res = await fetch(
        `${BASE_URL}/wp-json/wc/v3/customers?email=${encodeURIComponent(email)}`,
        { headers: getWcAuthHeaders(), cache: "no-store" }
      );
      if (!res.ok) {
        return NextResponse.json(
          { error: "Unable to verify account right now" },
          { status: 502 }
        );
      }
      const customers = await res.json();
      if (!Array.isArray(customers) || customers.length === 0) {
        return NextResponse.json(
          { error: "No account found with that email. Please register first." },
          { status: 404 }
        );
      }
      const customer = customers[0];
      const orders = await fetchCustomerOrders(customer.id);
      return NextResponse.json({ customer, orders });
    }

    if (action === "register") {
      const email = String(body?.email || "").trim().toLowerCase();
      const first_name = String(body?.first_name || "").trim();
      const last_name = String(body?.last_name || "").trim();
      const phone = String(body?.phone || "").trim();
      const company = String(body?.company || "").trim();

      if (!email || !first_name) {
        return NextResponse.json(
          { error: "First name and email are required" },
          { status: 400 }
        );
      }

      const username =
        email.split("@")[0].replace(/[^a-zA-Z0-9._-]/g, "") +
        "_" +
        Math.floor(100 + Math.random() * 900);

      const res = await fetch(`${BASE_URL}/wp-json/wc/v3/customers`, {
        method: "POST",
        headers: getWcAuthHeaders(),
        body: JSON.stringify({
          email,
          first_name,
          last_name,
          username,
          billing: {
            first_name,
            last_name,
            email,
            phone,
            company,
            country: "BD",
          },
          shipping: {
            first_name,
            last_name,
            company,
            country: "BD",
          },
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        return NextResponse.json(
          { error: data?.message || "Registration failed" },
          { status: res.status }
        );
      }
      return NextResponse.json({ customer: data, orders: [] });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const customerId = body?.customerId;
    if (!customerId) {
      return NextResponse.json({ error: "customerId is required" }, { status: 400 });
    }

    const payload: Record<string, unknown> = {};
    if (body.first_name !== undefined) payload.first_name = body.first_name;
    if (body.last_name !== undefined) payload.last_name = body.last_name;
    if (body.email !== undefined) payload.email = body.email;
    if (body.billing !== undefined) payload.billing = body.billing;
    if (body.shipping !== undefined) payload.shipping = body.shipping;

    const res = await fetch(`${BASE_URL}/wp-json/wc/v3/customers/${customerId}`, {
      method: "PUT",
      headers: getWcAuthHeaders(),
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json(
        { error: data?.message || "Update failed" },
        { status: res.status }
      );
    }
    return NextResponse.json({ customer: data });
  } catch {
    return NextResponse.json({ error: "Update error" }, { status: 500 });
  }
}
