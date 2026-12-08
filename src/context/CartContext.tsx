"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { StoreCart } from "@/lib/types";

interface CartContextValue {
  cart: StoreCart | null;
  isLoading: boolean;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  refreshCart: () => Promise<void>;
  addToCart: (productId: number, quantity?: number) => Promise<boolean>;
  updateItemQuantity: (key: string, quantity: number) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<StoreCart | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const refreshCart = useCallback(async () => {
    try {
      const res = await fetch("/api/store/cart", { cache: "no-store" });
      if (res.ok) {
        const data: StoreCart = await res.json();
        setCart(data);
      }
    } catch {
      // Ignore transient network errors on initial load
    }
  }, []);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = useCallback(async (productId: number, quantity = 1) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/store/cart/add-item", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: productId, quantity }),
      });
      if (res.ok) {
        const data: StoreCart = await res.json();
        setCart(data);
        setIsDrawerOpen(true);
        return true;
      }
      return false;
    } catch {
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateItemQuantity = useCallback(
    async (key: string, quantity: number) => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/store/cart/update-item", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ key, quantity }),
        });
        if (res.ok) {
          const data: StoreCart = await res.json();
          setCart(data);
        }
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const removeItem = useCallback(async (key: string) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/store/cart/remove-item", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key }),
      });
      if (res.ok) {
        const data: StoreCart = await res.json();
        setCart(data);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoading,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        refreshCart,
        addToCart,
        updateItemQuantity,
        removeItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
