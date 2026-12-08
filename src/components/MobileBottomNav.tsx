"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, LayoutGrid, ShoppingCart, User } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cart } = useCart();
  const totalItems = cart?.items_count ?? 0;
  const { items: wishlistItems } = useWishlist();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isShop = pathname.startsWith("/shop") || pathname.startsWith("/product");
  const isCart = pathname.startsWith("/cart") || pathname.startsWith("/checkout");
  const isWishlist = pathname.startsWith("/wishlist");
  const isAccount = pathname.startsWith("/account");
  const isHome = pathname === "/" || (!isShop && !isCart && !isWishlist && !isAccount);

  const navItems = [
    {
      label: "Home",
      href: "/",
      icon: Home,
      isActive: isHome,
      badge: 0,
    },
    {
      label: "Shop",
      href: "/shop",
      icon: LayoutGrid,
      isActive: isShop,
      badge: 0,
    },
    {
      label: "Cart",
      href: "/cart",
      icon: ShoppingCart,
      isActive: isCart,
      badge: totalItems,
    },
    {
      label: "Wishlist",
      href: "/wishlist",
      icon: Heart,
      isActive: isWishlist,
      badge: wishlistItems.length,
    },
    {
      label: "Account",
      href: "/account",
      icon: User,
      isActive: isAccount,
      badge: 0,
    },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#121619]/95 shadow-[0_-8px_28px_rgba(0,0,0,0.35)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 items-end px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group relative flex flex-col items-center justify-end py-1 text-center"
            >
              <span
                className={`relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 ease-out ${
                  item.isActive
                    ? "-translate-y-4 scale-105 bg-gradient-to-br from-[#86bc42] to-[#1a5da7] text-white shadow-[0_8px_22px_rgba(134,188,66,0.45)] ring-4 ring-[#121619]"
                    : "text-gray-400 group-hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={item.isActive ? 2.25 : 1.9} />
                {mounted && item.badge > 0 && (
                  <span
                    className={`absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold shadow-sm transition-transform duration-300 ${
                      item.isActive
                        ? "bg-white text-[#121619]"
                        : "bg-[#86bc42] text-[#0f1316]"
                    }`}
                  >
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                )}
              </span>
              <span
                className={`-mt-1 text-[11px] font-semibold transition-all duration-300 ${
                  item.isActive
                    ? "font-bold text-[#86bc42]"
                    : "text-gray-400 group-hover:text-white"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
