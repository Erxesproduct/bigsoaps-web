"use client";

import React from "react";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { formatMnt, getEffectivePrice, getScentTheme } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ProductRecord } from "@/lib/types";

export function ProductCard({ product }: { product: ProductRecord }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const wishlisted = isWishlisted(product.id);
  const price = getEffectivePrice(product);
  const hasDiscount = product.salePrice !== null && product.salePrice < product.price;
  const scent = getScentTheme(product.scentFamily);

  return (
    <article className="pop-card group flex h-full flex-col overflow-hidden rounded-2xl bg-white">
      {/* Vibrant Top Scent Color Stripe */}
      <div style={{ backgroundColor: scent.bgHex }} className="h-2 w-full" />

      {/* Product Image */}
      <div
        style={{ backgroundColor: scent.softBgHex }}
        className="relative aspect-square overflow-hidden border-b-2 border-[#111827]"
      >
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          {product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-106"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-2xl">{scent.emoji}</div>
          )}
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute top-2 left-2 flex flex-col gap-1">
          {hasDiscount && product.discountPercent && (
            <span className="rounded-full border-2 border-[#111827] bg-[#FFB800] px-2 py-0.5 text-[10px] font-extrabold text-[#111827]">
              -{product.discountPercent}%
            </span>
          )}
          {product.isGiftSet && (
            <span className="rounded-full border-2 border-[#111827] bg-[#E93E83] px-2 py-0.5 text-[9px] font-extrabold text-white">
              🎁 БАГЦ
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="absolute top-2 right-2 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Хүслийн жагсаалт"
            className={`flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#111827] transition-colors ${
              wishlisted ? "bg-[#E93E83] text-white" : "bg-white text-[#111827] hover:bg-[#FFF0F6]"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${wishlisted ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label="Шуурхай харах"
            className="hidden sm:flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#111827] bg-white text-[#111827] hover:bg-[#FFB800]"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
        <div>
          <span
            style={{ backgroundColor: scent.softBgHex, color: "#111827" }}
            className="inline-flex items-center gap-1 rounded-full border border-[#111827]/20 px-2 py-0.5 text-[9.5px] font-bold"
          >
            <span>{scent.emoji}</span>
            <span className="truncate max-w-[110px] sm:max-w-[160px]">{scent.nameMn}</span>
          </span>

          <Link href={`/products/${product.slug}`} className="block mt-1.5">
            <h3 className="font-display text-[12.5px] sm:text-[14px] font-bold leading-snug text-[#111827] group-hover:text-[#FF5E3A] line-clamp-2">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-3 pt-2.5 border-t border-dashed border-[#111827]/20">
          <div className="flex flex-wrap items-baseline gap-1.5">
            <span className="font-display text-sm sm:text-base font-extrabold text-[#111827]">
              {formatMnt(price)}
            </span>
            {hasDiscount && (
              <span className="text-[10.5px] font-bold text-[#6B7280] line-through">
                {formatMnt(product.price)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id, 1, product.options[0]?.values[0], true)}
            style={{ backgroundColor: scent.bgHex, color: scent.textOnBg }}
            className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-[#111827] py-2 text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.08em] transition-transform active:scale-97"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
            <span>Сагсанд</span>
          </button>
        </div>
      </div>
    </article>
  );
}
