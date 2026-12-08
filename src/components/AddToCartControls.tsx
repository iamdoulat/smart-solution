"use client";

import React, { useState } from "react";
import { Check, Loader2, Minus, PhoneCall, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface AddToCartControlsProps {
  productId: number;
  isPurchasable: boolean;
  inStock: boolean;
}

export function AddToCartControls({
  productId,
  isPurchasable,
  inStock,
}: AddToCartControlsProps) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  async function handleAdd() {
    setLoading(true);
    const ok = await addToCart(productId, qty);
    setLoading(false);
    if (ok) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  }

  if (!isPurchasable || !inStock) {
    return (
      <div className="flex flex-wrap gap-3">
        <a
          href="tel:+8809696046320"
          className="inline-flex items-center gap-2 rounded-lg bg-[#86bc42] px-6 py-3 text-sm font-bold text-white hover:bg-[#6fa031]"
        >
          <PhoneCall className="h-4 w-4" />
          <span>Call +880-9696-046320 for Price</span>
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center rounded-lg border border-gray-300 bg-white">
        <button
          type="button"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="px-3.5 py-2.5 text-gray-600 hover:bg-gray-100"
          aria-label="Decrease quantity"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="min-w-10 text-center text-sm font-bold text-gray-900">
          {qty}
        </span>
        <button
          type="button"
          onClick={() => setQty((q) => q + 1)}
          className="px-3.5 py-2.5 text-gray-600 hover:bg-gray-100"
          aria-label="Increase quantity"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        disabled={loading}
        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#86bc42] px-7 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#6fa031] disabled:opacity-60 sm:flex-none"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : added ? (
          <Check className="h-4 w-4" />
        ) : (
          <ShoppingCart className="h-4 w-4" />
        )}
        <span>
          {loading ? "Adding..." : added ? "Added to Cart" : "Add to Cart"}
        </span>
      </button>
    </div>
  );
}
