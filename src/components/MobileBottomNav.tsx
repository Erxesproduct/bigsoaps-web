"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gift, Home, ShoppingBag, Sparkles, Store } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, hydrated, setCartDrawerOpen } = useStore();

  if (pathname.startsWith("/products/") || pathname.startsWith("/checkout")) {
    return null;
  }

  const items = [
    { href: "/", label: "Нүүр", icon: Home, active: pathname === "/" },
    { href: "/shop", label: "Дэлгүүр", icon: Store, active: pathname.startsWith("/shop") },
    { href: "/scents", label: "Үнэрүүд", icon: Sparkles, active: pathname.startsWith("/scents") },
    { href: "/gifts", label: "Бэлэг", icon: Gift, active: pathname.startsWith("/gifts") },
  ];

  return (
    <nav
      aria-label="Гар утасны доод цэс"
      className="no-print fixed inset-x-0 bottom-0 z-30 border-t-2 border-[#111827] bg-[#FFFDF7] lg:hidden pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-15">
        {items.map(({ href, label, icon: Icon, active }) => (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center justify-center gap-1 transition-colors ${
              active ? "text-[#FF5E3A] font-bold" : "text-[#4B5563]"
            }`}
          >
            <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.3 : 1.8} />
            <span className="text-[10px]">{label}</span>
          </Link>
        ))}

        <button
          type="button"
          onClick={() => setCartDrawerOpen(true)}
          className="flex flex-col items-center justify-center gap-1 text-[#111827] font-bold"
        >
          <span className="relative">
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={2.1} />
            {hydrated && cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full border border-[#111827] bg-[#FFB800] px-1 text-[9px] font-extrabold text-[#111827]">
                {cartCount}
              </span>
            )}
          </span>
          <span className="text-[10px]">Сагс</span>
        </button>
      </div>
    </nav>
  );
}
