"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import {
  SCENT_LIST,
  formatMnt,
  getAllProducts,
  getEffectivePrice,
  getProductsInCategory,
  getRootCategories,
} from "@/lib/catalog";
import type { ScentFamilyKey } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

type SortMode = "featured" | "price_asc" | "price_desc" | "discount";
type AudienceFilter = "all" | "women" | "men" | "unisex";

export function ShopCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("category")
    ? Number(searchParams.get("category"))
    : null;
  const initialScent = (searchParams.get("scent") as ScentFamilyKey | null) ?? null;
  const initialAudience = (searchParams.get("audience") as AudienceFilter | null) ?? "all";
  const initialSale = searchParams.get("sale") === "1";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(
    initialCategory && Number.isFinite(initialCategory) ? initialCategory : null
  );
  const [selectedScent, setSelectedScent] = useState<ScentFamilyKey | null>(initialScent);
  const [audience, setAudience] = useState<AudienceFilter>(initialAudience);
  const [onlySale, setOnlySale] = useState(initialSale);
  const [maxPrice, setMaxPrice] = useState<number>(150000);
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const rootCategories = useMemo(() => getRootCategories(), []);
  const allProducts = useMemo(() => getAllProducts(), []);

  const highestPrice = useMemo(
    () => Math.max(...allProducts.map((p) => getEffectivePrice(p)), 100000),
    [allProducts]
  );

  const effectiveMaxPrice = Math.min(maxPrice, highestPrice);

  const filteredProducts = useMemo(() => {
    const base = selectedCategory ? getProductsInCategory(selectedCategory) : allProducts;
    const q = query.trim().toLowerCase();

    const list = base.filter((p) => {
      const price = getEffectivePrice(p);
      if (price > effectiveMaxPrice) return false;
      if (selectedScent && p.scentFamily !== selectedScent) return false;
      if (audience !== "all" && p.audience !== audience) return false;
      if (onlySale && !p.isOnSale) return false;
      if (q) {
        const hay = `${p.name} ${p.categoryName} ${p.shortDescription} ${p.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price_asc") {
      sorted.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    } else if (sortBy === "discount") {
      sorted.sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0));
    } else {
      sorted.sort((a, b) => {
        const aScore = (a.isBestseller ? 10 : 0) + (a.isOnSale ? 4 : 0) + (a.isFeatured ? 2 : 0);
        const bScore = (b.isBestseller ? 10 : 0) + (b.isOnSale ? 4 : 0) + (b.isFeatured ? 2 : 0);
        return bScore - aScore;
      });
    }
    return sorted;
  }, [allProducts, selectedCategory, query, effectiveMaxPrice, selectedScent, audience, onlySale, sortBy]);

  const activeFilterCount =
    (selectedCategory ? 1 : 0) +
    (selectedScent ? 1 : 0) +
    (audience !== "all" ? 1 : 0) +
    (onlySale ? 1 : 0) +
    (effectiveMaxPrice < highestPrice ? 1 : 0) +
    (query.trim() ? 1 : 0);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory(null);
    setSelectedScent(null);
    setAudience("all");
    setOnlySale(false);
    setMaxPrice(highestPrice);
    setSortBy("featured");
    router.replace("/shop", { scroll: false });
  };

  const renderFilterControls = () => (
    <div className="space-y-6">
      {/* Category Pills */}
      <div>
        <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#111827]">
          Ангилал
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            className={`rounded-full border-2 border-[#111827] px-3 py-1.5 text-xs font-bold transition ${
              selectedCategory === null
                ? "bg-[#111827] text-white"
                : "bg-white text-[#111827] hover:bg-[#FFFBEB]"
            }`}
          >
            Бүгд ({allProducts.length})
          </button>
          {rootCategories.map((cat) => {
            const count = getProductsInCategory(cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(active ? null : cat.id)}
                className={`rounded-full border-2 border-[#111827] px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-[#FF5E3A] text-white"
                    : "bg-white text-[#111827] hover:bg-[#FFF1EC]"
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Scent Mood Filter */}
      <div>
        <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#111827]">
          Үнэрийн төрөл
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-2">
          {SCENT_LIST.map((scent) => {
            const active = selectedScent === scent.key;
            return (
              <button
                key={scent.key}
                type="button"
                onClick={() => setSelectedScent(active ? null : scent.key)}
                style={{
                  backgroundColor: active ? scent.bgHex : scent.softBgHex,
                  color: active ? scent.textOnBg : "#111827",
                }}
                className="flex items-center justify-between rounded-xl border-2 border-[#111827] px-3 py-2 text-left text-xs font-extrabold transition hover:scale-[1.01]"
              >
                <span className="flex items-center gap-2">
                  <span>{scent.emoji}</span>
                  <span>{scent.nameMn}</span>
                </span>
                {active && <span className="text-[10px]">✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Audience Filter */}
      <div>
        <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#111827]">
          Хэнд зориулсан бэ?
        </h3>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            { key: "all" as const, label: "Бүгд" },
            { key: "women" as const, label: "🌺 Эмэгтэй" },
            { key: "men" as const, label: "⚡ Эрэгтэй" },
            { key: "unisex" as const, label: "✨ Унисекс" },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setAudience(item.key)}
              className={`rounded-xl border-2 border-[#111827] px-3 py-2 text-xs font-bold transition ${
                audience === item.key
                  ? "bg-[#2D3FE0] text-white"
                  : "bg-white text-[#111827] hover:bg-[#EEF1FF]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Slider */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#111827]">
            Үнийн дээд хязгаар
          </h3>
          <span className="rounded-full border-2 border-[#111827] bg-[#FFB800] px-2.5 py-0.5 text-xs font-extrabold text-[#111827]">
            {formatMnt(effectiveMaxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={20000}
          max={highestPrice}
          step={1000}
          value={effectiveMaxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full accent-[#FF5E3A]"
          aria-label="Үнийн дээд хязгаар"
        />
        <div className="mt-1 flex justify-between text-[11px] font-semibold text-[#6B7280]">
          <span>20,000₮</span>
          <span>{formatMnt(highestPrice)}</span>
        </div>
      </div>

      {/* On Sale Toggle */}
      <label className="flex cursor-pointer items-center justify-between rounded-xl border-2 border-[#111827] bg-[#FFFBEB] px-3.5 py-2.5">
        <span className="text-xs font-extrabold text-[#111827]">🔥 Зөвхөн хямдралтай</span>
        <input
          type="checkbox"
          checked={onlySale}
          onChange={(e) => setOnlySale(e.target.checked)}
          className="h-4 w-4 accent-[#E93E83]"
        />
      </label>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="pop-btn flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-xs font-extrabold text-[#111827]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Шүүлтүүр цэвэрлэх ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Top Playful Header Banner */}
      <div className="pop-card relative overflow-hidden rounded-3xl bg-[#FFB800] p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-white px-3.5 py-1 text-[11px] font-extrabold uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#FF5E3A]" /> {allProducts.length} бодит бүтээгдэхүүн · bigsoaps.mn
            </span>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-[#111827] sm:text-4xl">
              БҮХ САВАН & БИЕ АРЧИЛГАА 🫧
            </h1>
            <p className="mt-1.5 max-w-xl text-xs font-semibold text-[#111827]/85 sm:text-sm">
              San Francisco Soap Company-ийн California үнэрт саван, Man Bar, ямааны сүүтэй саван ба бэлгийн багцуудыг үнэр болон ангиллаар шүүж сонгоорой.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {SCENT_LIST.slice(0, 4).map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setSelectedScent(selectedScent === s.key ? null : s.key)}
                style={{
                  backgroundColor: selectedScent === s.key ? "#111827" : s.bgHex,
                  color: selectedScent === s.key ? "#FFFFFF" : s.textOnBg,
                }}
                className="rounded-full border-2 border-[#111827] px-3 py-1.5 text-xs font-extrabold transition hover:scale-105"
              >
                {s.emoji} {s.nameMn.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search + Sort + Mobile Filter Bar */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#4B5563]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Саван, Man Bar, Goat Milk, үнэр хайх..."
            className="w-full rounded-full border-2 border-[#111827] bg-white py-2.5 pr-4 pl-10 text-base sm:text-sm font-semibold text-[#111827] placeholder:text-[#6B7280] focus:ring-2 focus:ring-[#FF5E3A] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="pop-btn inline-flex items-center gap-2 rounded-full bg-[#00A896] px-4 py-2 text-xs font-extrabold text-white lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Шүүлтүүр {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            aria-label="Эрэмбэлэх"
            className="rounded-full border-2 border-[#111827] bg-white px-4 py-2 text-base sm:text-xs font-extrabold text-[#111827] focus:outline-none"
          >
            <option value="featured">Онцлох & Бестселлер</option>
            <option value="price_asc">Үнэ: Багаас их рүү</option>
            <option value="price_desc">Үнэ: Ихээс бага руу</option>
            <option value="discount">Хямдрал ихтэй</option>
          </select>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="pop-card sticky top-24 rounded-3xl bg-white p-5">
            {renderFilterControls()}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          <div className="mb-4 flex items-center justify-between text-xs font-bold text-[#4B5563]">
            <span>Нийт {filteredProducts.length} бүтээгдэхүүн олдлоо</span>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-extrabold text-[#FF5E3A] underline"
              >
                Бүгдийг харах
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="pop-card rounded-3xl bg-white p-10 text-center">
              <p className="text-4xl">🫧</p>
              <h2 className="mt-3 font-display text-lg font-extrabold text-[#111827]">
                Тохирох бүтээгдэхүүн олдсонгүй
              </h2>
              <p className="mt-1 text-sm text-[#6B7280]">
                Шүүлтүүрээ өөрчлөх эсвэл бүх бүтээгдэхүүнээ хараад үзээрэй.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="pop-btn mt-5 rounded-full bg-[#FF5E3A] px-6 py-2.5 text-xs font-extrabold text-white"
              >
                Бүх бүтээгдэхүүн харах
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 lg:hidden">
          <div className="flex h-[100dvh] w-[88vw] max-w-sm flex-col border-l-4 border-[#111827] bg-[#FFFDF7]">
            <div className="flex items-center justify-between border-b-2 border-[#111827] bg-[#FFB800] px-5 py-4">
              <h2 className="font-display text-sm font-extrabold text-[#111827]">
                ШҮҮЛТҮҮР ({filteredProducts.length})
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#111827] bg-white"
                aria-label="Хаах"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{renderFilterControls()}</div>
            <div className="border-t-2 border-[#111827] bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="pop-btn w-full rounded-full bg-[#111827] py-3 text-xs font-extrabold text-white"
              >
                {filteredProducts.length} бүтээгдэхүүн харах
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
