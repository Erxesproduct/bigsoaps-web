"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import {
  SCENT_LIST,
  formatMnt,
  getAllProducts,
  getEffectivePrice,
  getRootCategories,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

const NAV_LINKS = [
  { href: "/", label: "Нүүр" },
  { href: "/shop", label: "Бүх саван" },
  { href: "/scents", label: "Үнэрүүд 🌈" },
  { href: "/gifts", label: "Бэлгийн багц 🎁" },
  { href: "/delivery", label: "Хүргэлт" },
  { href: "/about", label: "Холбоо барих" },
];

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, setCartDrawerOpen, hydrated } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuPath, setMenuPath] = useState(pathname);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    if (mobileOpen) setMobileOpen(false);
    if (searchOpen) setSearchOpen(false);
  }

  const allProducts = useMemo(() => getAllProducts(), []);
  const categories = useMemo(() => getRootCategories(), []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allProducts.slice(0, 4);
    return allProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [allProducts, searchQuery]);

  return (
    <>
      {/* Colorful Rainbow-Pop Marquee Top Strip */}
      <div className="bg-[#111827] text-[#FFFDF7] overflow-hidden border-b-2 border-[#111827] py-2">
        <div className="animate-marquee flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.18em]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 shrink-0 pr-8">
              <span className="text-[#FFB800]">🫧 SAN FRANCISCO SOAP CO. MONGOLIA</span>
              <span className="text-[#00A896]">✦ BIG BARS · BOLD SCENTS</span>
              <span className="text-[#FF5E3A]">✦ BOOKLO ХҮРГЭЛТ 24–48 ЦАГ</span>
              <span className="text-[#EC4899]">✦ GOAT MILK · MAN BAR · BITCH BAR</span>
              <span className="text-[#10B981]">✦ УТАС: 8004-5577</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Sticky Pop Header */}
      <header className="sticky top-0 z-40 w-full bg-[#FFFDF7]/96 backdrop-blur-md border-b-2 border-[#111827]">
        <div className="mx-auto grid h-16 sm:h-19 max-w-7xl grid-cols-[1fr_auto_1fr] lg:flex items-center justify-between px-3 sm:px-6 lg:px-8">
          {/* Mobile Left */}
          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Цэс нээх"
              className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#FFB800] text-[#111827]"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Хайлт"
              className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#111827] bg-white text-[#111827]"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>

          {/* Colorful Brand Wordmark */}
          <Link href="/" className="flex items-center gap-2.5 justify-self-center group">
            <span className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#FF5E3A] font-display text-sm font-extrabold text-white shadow-[2px_2px_0px_#111827] transition-transform group-hover:-rotate-6">
              SF
            </span>
            <div className="text-center lg:text-left leading-none">
              <span className="block font-display text-[15px] sm:text-[18px] font-extrabold tracking-tight text-[#111827]">
                BIG<span className="text-[#FF5E3A]">SOAPS</span>
              </span>
              <span className="block text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.2em] text-[#00A896] mt-0.5">
                San Francisco Soap Co.
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Үндсэн цэс">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                    active
                      ? "bg-[#111827] text-[#FFB800]"
                      : "text-[#111827] hover:bg-[#FFB800]/30"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Хайлт"
              className="hidden lg:flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#111827] bg-white hover:bg-[#00A896] hover:text-white transition-colors"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/account"
              aria-label="Бүртгэл"
              className="hidden lg:flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#111827] bg-white hover:bg-[#2D3FE0] hover:text-white transition-colors"
            >
              <User className="h-4 w-4" />
            </Link>

            <Link
              href="/wishlist"
              aria-label="Хүслийн жагсаалт"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#111827] bg-white hover:bg-[#E93E83] hover:text-white transition-colors"
            >
              <Heart className="h-4 w-4" />
              {hydrated && wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border border-[#111827] bg-[#E93E83] px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label="Сагс"
              className="relative flex h-10 items-center gap-1.5 rounded-xl border-2 border-[#111827] bg-[#FFB800] px-2.5 sm:px-3.5 text-xs font-extrabold text-[#111827] shadow-[2px_2px_0px_#111827] hover:bg-[#FF5E3A] hover:text-white transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Сагс</span>
              {hydrated && cartCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#111827] px-1 text-[10px] font-bold text-[#FFB800]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Instant Search Bar */}
        {searchOpen && (
          <div className="border-t-2 border-[#111827] bg-[#FFFBEB] shadow-xl max-h-[75dvh] overflow-y-auto">
            <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6">
              <div className="flex items-center gap-3 rounded-2xl border-2 border-[#111827] bg-white px-4 py-2.5">
                <Search className="h-4 w-4 text-[#FF5E3A]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Саван, үнэр хайх (Mango, Man Bar, Waterlily, Magnolia, Gift)..."
                  autoFocus
                  className="w-full bg-transparent text-base sm:text-sm font-medium focus:outline-none"
                />
                <button type="button" onClick={() => setSearchOpen(false)} aria-label="Хаах">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {searchResults.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-3 rounded-2xl border-2 border-[#111827] bg-white p-2.5 hover:bg-[#FFF1EC]"
                  >
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#111827]/20">
                      {p.images[0] && (
                        <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-[#111827]">{p.name}</p>
                      <p className="mt-0.5 text-xs font-extrabold text-[#FF5E3A]">
                        {formatMnt(getEffectivePrice(p))}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Playful Colorful Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-[#111827]/70 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="flex h-[100dvh] w-[88%] max-w-sm flex-col bg-[#FFFDF7] border-r-2 border-[#111827]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b-2 border-[#111827] bg-[#FFB800] px-5 py-4">
              <span className="font-display text-lg font-extrabold text-[#111827]">
                BIG<span className="text-[#FF5E3A]">SOAPS</span> 🫧
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Хаах"
                className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#111827] bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border-2 border-[#111827] bg-white py-2.5 text-center text-xs font-bold"
                >
                  Миний бүртгэл
                </Link>
                <Link
                  href="/orders"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border-2 border-[#111827] bg-white py-2.5 text-center text-xs font-bold"
                >
                  Захиалгууд
                </Link>
              </div>

              <nav className="space-y-1.5">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl border-2 border-transparent px-3 py-2.5 font-display text-base font-bold text-[#111827] hover:border-[#111827] hover:bg-[#FFF1EC]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FF5E3A]">
                  Үнэрээр сонгох
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {SCENT_LIST.map((scent) => (
                    <Link
                      key={scent.key}
                      href={`/shop?scent=${scent.key}`}
                      onClick={() => setMobileOpen(false)}
                      style={{ backgroundColor: scent.bgHex, color: scent.textOnBg }}
                      className="rounded-full border-2 border-[#111827] px-3 py-1 text-[11px] font-bold"
                    >
                      {scent.emoji} {scent.nameMn}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#00A896]">
                  Ангилал
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/shop?category=${cat.id}`}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl border-2 border-[#111827] bg-white px-3 py-1.5 text-xs font-bold"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t-2 border-[#111827] bg-[#2D3FE0] px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-xs font-bold text-white">
              Утас: <a href="tel:80045577" className="underline text-[#FFB800]">8004-5577</a> · info@bigsoaps.mn
            </div>
          </div>
        </div>
      )}
    </>
  );
}
