"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Heart,
  LayoutDashboard,
  Loader2,
  LogOut,
  MapPin,
  Package,
  ShoppingBag,
  User,
  UserPlus,
} from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";

interface Address {
  first_name?: string;
  last_name?: string;
  company?: string;
  address_1?: string;
  address_2?: string;
  city?: string;
  postcode?: string;
  country?: string;
  email?: string;
  phone?: string;
}

interface Customer {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  username: string;
  billing: Address;
  shipping: Address;
}

interface OrderItem {
  id: number;
  name: string;
  quantity: number;
  total: string;
}

interface Order {
  id: number;
  number: string;
  status: string;
  date_created: string;
  total: string;
  currency_symbol?: string;
  line_items: OrderItem[];
}

type Tab = "dashboard" | "orders" | "addresses" | "details";

const STORAGE_KEY = "smart_solution_customer_id";

const STATUS_BADGE: Record<string, string> = {
  completed: "bg-emerald-100 text-emerald-800",
  processing: "bg-blue-100 text-blue-800",
  "on-hold": "bg-amber-100 text-amber-800",
  pending: "bg-gray-100 text-gray-700",
  cancelled: "bg-red-100 text-red-700",
  refunded: "bg-purple-100 text-purple-700",
};

export function AccountPortal() {
  const { items: wishlistItems } = useWishlist();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [booting, setBooting] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [authMode, setAuthMode] = useState<"login" | "register">("login");

  // Auth form states
  const [loginEmail, setLoginEmail] = useState("");
  const [regFirstName, setRegFirstName] = useState("");
  const [regLastName, setRegLastName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regCompany, setRegCompany] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  // Edit states
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [editingAddress, setEditingAddress] = useState<"billing" | "shipping" | null>(null);
  const [addrForm, setAddrForm] = useState<Address>({});
  const [detailsForm, setDetailsForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
  });

  useEffect(() => {
    const savedId = localStorage.getItem(STORAGE_KEY);
    if (!savedId) {
      setBooting(false);
      return;
    }
    fetch(`/api/account?customerId=${encodeURIComponent(savedId)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.customer) {
          setCustomer(data.customer);
          setOrders(data.orders || []);
          setDetailsForm({
            first_name: data.customer.first_name || "",
            last_name: data.customer.last_name || "",
            email: data.customer.email || "",
          });
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
      })
      .catch(() => localStorage.removeItem(STORAGE_KEY))
      .finally(() => setBooting(false));
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login", email: loginEmail }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Sign in failed");
        return;
      }
      localStorage.setItem(STORAGE_KEY, String(data.customer.id));
      setCustomer(data.customer);
      setOrders(data.orders || []);
      setDetailsForm({
        first_name: data.customer.first_name || "",
        last_name: data.customer.last_name || "",
        email: data.customer.email || "",
      });
    } catch {
      setAuthError("Network error. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "register",
          first_name: regFirstName,
          last_name: regLastName,
          email: regEmail,
          phone: regPhone,
          company: regCompany,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Registration failed");
        return;
      }
      localStorage.setItem(STORAGE_KEY, String(data.customer.id));
      setCustomer(data.customer);
      setOrders([]);
      setDetailsForm({
        first_name: data.customer.first_name || "",
        last_name: data.customer.last_name || "",
        email: data.customer.email || "",
      });
    } catch {
      setAuthError("Network error. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleSaveAddress(e: React.FormEvent) {
    e.preventDefault();
    if (!customer || !editingAddress) return;
    setSaving(true);
    setSaveMsg("");
    try {
      const res = await fetch("/api/account", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: customer.id,
          [editingAddress]: addrForm,
        }),
      });
      const data = await res.json();
      if (res.ok && data.customer) {
        setCustomer(data.customer);
        setEditingAddress(null);
        setSaveMsg("Address updated successfully.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveDetails(e: React.FormEvent) {
    e.preventDefault();
    if (!customer) return;
    setSaving(true);
    setSaveMsg("");
    try {
      const res = await fetch("/api/account", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: customer.id,
          ...detailsForm,
        }),
      });
      const data = await res.json();
      if (res.ok && data.customer) {
        setCustomer(data.customer);
        setSaveMsg("Account details saved.");
      }
    } finally {
      setSaving(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem(STORAGE_KEY);
    setCustomer(null);
    setOrders([]);
    setActiveTab("dashboard");
  }

  if (booting) {
    return (
      <div className="flex items-center justify-center py-20 text-gray-500">
        <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#86bc42]" />
        <span>Loading your account...</span>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-gray-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="mb-6 flex rounded-xl bg-gray-100 p-1">
          <button
            type="button"
            onClick={() => {
              setAuthMode("login");
              setAuthError("");
            }}
            className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition-colors ${
              authMode === "login"
                ? "bg-white text-[#1a5da7] shadow-xs"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode("register");
              setAuthError("");
            }}
            className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition-colors ${
              authMode === "register"
                ? "bg-white text-[#1a5da7] shadow-xs"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Register
          </button>
        </div>

        {authError && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
            {authError}
          </div>
        )}

        {authMode === "login" ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-gray-700 uppercase">
                Account Email Address
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="you@factory.com"
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-[#1a5da7] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={authLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1a5da7] py-3 text-sm font-bold text-white transition-colors hover:bg-[#144a86] disabled:opacity-60"
            >
              {authLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Access My Account</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-gray-700 uppercase">
                  First Name *
                </label>
                <input
                  type="text"
                  required
                  value={regFirstName}
                  onChange={(e) => setRegFirstName(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#1a5da7] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-gray-700 uppercase">
                  Last Name
                </label>
                <input
                  type="text"
                  value={regLastName}
                  onChange={(e) => setRegLastName(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#1a5da7] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-gray-700 uppercase">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#1a5da7] focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-gray-700 uppercase">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="+880..."
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#1a5da7] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-gray-700 uppercase">
                  Company / Factory
                </label>
                <input
                  type="text"
                  value={regCompany}
                  onChange={(e) => setRegCompany(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#1a5da7] focus:outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={authLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#86bc42] py-3 text-sm font-bold text-[#0f1316] transition-colors hover:bg-[#77ab36] disabled:opacity-60"
            >
              {authLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <UserPlus className="h-4 w-4" />
              )}
              <span>Create Buyer Account</span>
            </button>
          </form>
        )}
      </div>
    );
  }

  const displayName =
    [customer.first_name, customer.last_name].filter(Boolean).join(" ") ||
    customer.username ||
    customer.email;

  const sidebarItems: { id: Tab; label: string; icon: React.ElementType; count?: number }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "orders", label: "Orders", icon: Package, count: orders.length },
    { id: "addresses", label: "Addresses", icon: MapPin },
    { id: "details", label: "Account Details", icon: User },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* WooCommerce My Account Sidebar */}
      <aside className="rounded-2xl border border-gray-200 bg-white p-4 shadow-xs lg:col-span-3 lg:self-start">
        <div className="mb-4 border-b border-gray-100 pb-4">
          <div className="text-xs font-semibold text-gray-400 uppercase">Signed in as</div>
          <div className="mt-0.5 truncate text-sm font-bold text-gray-900">{displayName}</div>
          <div className="truncate text-xs text-gray-500">{customer.email}</div>
        </div>

        <nav className="space-y-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSaveMsg("");
                  setEditingAddress(null);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#1a5da7] text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </span>
                {typeof item.count === "number" && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active ? "bg-white/20 text-white" : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}

          <Link
            href="/wishlist"
            className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-100"
          >
            <span className="flex items-center gap-2.5">
              <Heart className="h-4 w-4 text-rose-500" />
              <span>Wishlist</span>
            </span>
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-bold text-gray-700">
              {wishlistItems.length}
            </span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            <span>Log out</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs lg:col-span-9">
        {saveMsg && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>{saveMsg}</span>
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Hello, {displayName}
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                From your account dashboard you can view your recent orders,
                manage your shipping and billing addresses, and edit your account
                details.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setActiveTab("orders")}
                className="rounded-xl border border-gray-200 bg-[#f8faf7] p-4 text-left transition-colors hover:border-[#86bc42]"
              >
                <Package className="h-5 w-5 text-[#1a5da7]" />
                <div className="mt-2 text-2xl font-extrabold text-gray-900">
                  {orders.length}
                </div>
                <div className="text-xs font-semibold text-gray-500">
                  Total Orders
                </div>
              </button>

              <Link
                href="/wishlist"
                className="rounded-xl border border-gray-200 bg-[#f8faf7] p-4 text-left transition-colors hover:border-[#86bc42]"
              >
                <Heart className="h-5 w-5 text-rose-500" />
                <div className="mt-2 text-2xl font-extrabold text-gray-900">
                  {wishlistItems.length}
                </div>
                <div className="text-xs font-semibold text-gray-500">
                  Saved Wishlist Items
                </div>
              </Link>

              <Link
                href="/shop"
                className="rounded-xl border border-gray-200 bg-[#f8faf7] p-4 text-left transition-colors hover:border-[#86bc42]"
              >
                <ShoppingBag className="h-5 w-5 text-[#86bc42]" />
                <div className="mt-2 text-sm font-extrabold text-gray-900">
                  Browse Catalog
                </div>
                <div className="text-xs font-semibold text-gray-500">
                  Machines &amp; OEM Parts
                </div>
              </Link>
            </div>
          </div>
        )}

        {activeTab === "orders" && (
          <div>
            <h2 className="mb-4 text-lg font-bold text-gray-900">Order History</h2>
            {orders.length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-200 py-10 text-center text-sm text-gray-500">
                No orders found for this account yet.{" "}
                <Link href="/shop" className="font-bold text-[#1a5da7] hover:underline">
                  Browse products
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 text-xs font-bold text-gray-500 uppercase">
                      <th className="py-3 pr-4">Order</th>
                      <th className="py-3 pr-4">Date</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3 pr-4">Items</th>
                      <th className="py-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {orders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50">
                        <td className="py-3.5 pr-4 font-bold text-[#1a5da7]">
                          #{order.number || order.id}
                        </td>
                        <td className="py-3.5 pr-4 text-gray-600">
                          {new Date(order.date_created).toLocaleDateString()}
                        </td>
                        <td className="py-3.5 pr-4">
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${
                              STATUS_BADGE[order.status] || "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3.5 pr-4 text-xs text-gray-600">
                          {order.line_items?.map((i) => `${i.name} × ${i.quantity}`).join(", ")}
                        </td>
                        <td className="py-3.5 text-right font-bold text-gray-900">
                          ৳{Number(order.total || 0).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === "addresses" && (
          <div>
            <h2 className="mb-4 text-lg font-bold text-gray-900">
              Billing &amp; Shipping Addresses
            </h2>
            {editingAddress ? (
              <form onSubmit={handleSaveAddress} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="First Name"
                    value={addrForm.first_name || ""}
                    onChange={(e) => setAddrForm({ ...addrForm, first_name: e.target.value })}
                    className="rounded-xl border border-gray-300 px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={addrForm.last_name || ""}
                    onChange={(e) => setAddrForm({ ...addrForm, last_name: e.target.value })}
                    className="rounded-xl border border-gray-300 px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Company / Factory"
                    value={addrForm.company || ""}
                    onChange={(e) => setAddrForm({ ...addrForm, company: e.target.value })}
                    className="rounded-xl border border-gray-300 px-3.5 py-2 text-sm sm:col-span-2"
                  />
                  <input
                    type="text"
                    placeholder="Street Address"
                    value={addrForm.address_1 || ""}
                    onChange={(e) => setAddrForm({ ...addrForm, address_1: e.target.value })}
                    className="rounded-xl border border-gray-300 px-3.5 py-2 text-sm sm:col-span-2"
                  />
                  <input
                    type="text"
                    placeholder="City"
                    value={addrForm.city || ""}
                    onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })}
                    className="rounded-xl border border-gray-300 px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Phone"
                    value={addrForm.phone || ""}
                    onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })}
                    className="rounded-xl border border-gray-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-xl bg-[#1a5da7] px-5 py-2 text-sm font-bold text-white hover:bg-[#144a86]"
                  >
                    {saving ? "Saving..." : "Save Address"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingAddress(null)}
                    className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(["billing", "shipping"] as const).map((type) => {
                  const addr = customer[type] || {};
                  return (
                    <div
                      key={type}
                      className="rounded-xl border border-gray-200 bg-[#f8faf7] p-4"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <h3 className="text-sm font-bold text-gray-900 capitalize">
                          {type} Address
                        </h3>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingAddress(type);
                            setAddrForm(addr);
                          }}
                          className="text-xs font-bold text-[#1a5da7] hover:underline"
                        >
                          Edit
                        </button>
                      </div>
                      <div className="space-y-0.5 text-xs text-gray-600">
                        <div>
                          {[addr.first_name, addr.last_name].filter(Boolean).join(" ") || "—"}
                        </div>
                        {addr.company && <div>{addr.company}</div>}
                        <div>{addr.address_1 || "No street address set"}</div>
                        {addr.city && <div>{addr.city}</div>}
                        {addr.phone && <div>{addr.phone}</div>}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === "details" && (
          <form onSubmit={handleSaveDetails} className="max-w-lg space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Account Details</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-gray-700 uppercase">
                  First Name
                </label>
                <input
                  type="text"
                  value={detailsForm.first_name}
                  onChange={(e) =>
                    setDetailsForm({ ...detailsForm, first_name: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-gray-700 uppercase">
                  Last Name
                </label>
                <input
                  type="text"
                  value={detailsForm.last_name}
                  onChange={(e) =>
                    setDetailsForm({ ...detailsForm, last_name: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-gray-700 uppercase">
                Email Address
              </label>
              <input
                type="email"
                value={detailsForm.email}
                onChange={(e) =>
                  setDetailsForm({ ...detailsForm, email: e.target.value })
                }
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#1a5da7] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#144a86]"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
