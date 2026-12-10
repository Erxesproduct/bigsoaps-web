"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import {
  catalog,
  formatMnt,
  getEffectivePrice,
  getScentTheme,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ProductRecord } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

export function ProductDetailClient({
  product,
  related,
}: {
  product: ProductRecord;
  related: ProductRecord[];
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    product.options[0]?.values[0]
  );

  const scent = getScentTheme(product.scentFamily);
  const price = getEffectivePrice(product);
  const hasDiscount = product.salePrice !== null && product.salePrice < product.price;
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="pb-24 lg:pb-12">
      {/* Top Color Breadcrumb Strip */}
      <div
        style={{ backgroundColor: scent.bgHex, color: scent.textOnBg }}
        className="border-b-4 border-[#111827] py-3"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> Бүх бүтээгдэхүүн рүү буцах
          </Link>
          <span className="rounded-full border-2 border-[#111827] bg-white px-3 py-0.5 text-[11px] font-extrabold text-[#111827]">
            {scent.emoji} {scent.nameMn}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div
              style={{ backgroundColor: scent.softBgHex }}
              className="pop-card relative aspect-square overflow-hidden rounded-3xl"
            >
              {product.images[activeImage] ? (
                <img
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-6xl">
                  {scent.emoji}
                </div>
              )}

              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {hasDiscount && product.discountPercent && (
                  <span className="rounded-full border-2 border-[#111827] bg-[#FFB800] px-3 py-1 text-xs font-extrabold text-[#111827]">
                    -{product.discountPercent}% ХЯМДРАЛ
                  </span>
                )}
                {product.isGiftSet && (
                  <span className="rounded-full border-2 border-[#111827] bg-[#E93E83] px-3 py-1 text-xs font-extrabold text-white">
                    🎁 Бэлгийн багц
                  </span>
                )}
              </div>
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1 no-scrollbar">
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition ${
                      activeImage === idx
                        ? "border-[#111827] ring-2 ring-[#FF5E3A]"
                        : "border-[#111827]/30 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Column */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border-2 border-[#111827] bg-[#FFFBEB] px-3 py-1 text-[11px] font-extrabold text-[#111827]">
                {product.categoryName}
              </span>
              <span className="rounded-full border-2 border-[#111827] bg-white px-3 py-1 text-[11px] font-bold text-[#4B5563]">
                SKU: {product.sku}
              </span>
            </div>

            <h1 className="mt-4 font-display text-2xl font-extrabold leading-tight text-[#111827] sm:text-4xl">
              {product.name}
            </h1>

            {/* Price Block */}
            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-[#111827] sm:text-4xl">
                {formatMnt(price)}
              </span>
              {hasDiscount && (
                <span className="text-lg font-bold text-[#9CA3AF] line-through">
                  {formatMnt(product.price)}
                </span>
              )}
            </div>

            {/* Scent Card */}
            <div
              style={{ backgroundColor: scent.softBgHex }}
              className="mt-5 rounded-2xl border-2 border-[#111827] p-4"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#111827]">
                <span className="text-base">{scent.emoji}</span>
                <span>Үнэрийн профайл · {scent.nameEn}</span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-[#111827]">{scent.notesMn}</p>
              <p className="mt-0.5 text-xs text-[#4B5563]">{scent.vibeMn}</p>
            </div>

            {/* Product Options if any */}
            {product.options.length > 0 && (
              <div className="mt-5 space-y-3">
                {product.options.map((opt) => (
                  <div key={opt.name}>
                    <p className="text-xs font-extrabold uppercase text-[#111827]">{opt.name}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {opt.values.map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setSelectedOption(val)}
                          className={`rounded-full border-2 border-[#111827] px-4 py-1.5 text-xs font-extrabold transition ${
                            selectedOption === val
                              ? "bg-[#111827] text-white"
                              : "bg-white text-[#111827] hover:bg-[#FFFBEB]"
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity + Add to Cart */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border-2 border-[#111827] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-11 w-11 items-center justify-center rounded-l-full hover:bg-[#FFFBEB]"
                  aria-label="Тоо хасах"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-10 text-center text-sm font-extrabold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="flex h-11 w-11 items-center justify-center rounded-r-full hover:bg-[#FFFBEB]"
                  aria-label="Тоо нэмэх"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product.id, quantity, selectedOption, true)}
                style={{ backgroundColor: scent.bgHex, color: scent.textOnBg }}
                className="pop-btn flex-1 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-extrabold"
              >
                <ShoppingBag className="h-4 w-4" />
                Сагсанд нэмэх · {formatMnt(price * quantity)}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`pop-btn flex h-12 w-12 items-center justify-center rounded-full ${
                  wishlisted ? "bg-[#E93E83] text-white" : "bg-white text-[#111827]"
                }`}
                aria-label="Хүслийн жагсаалт"
              >
                <Heart className={`h-5 w-5 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Trust / BOOKLO Delivery Info */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border-2 border-[#111827] bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#111827]">
                  <Truck className="h-4 w-4 text-[#00A896]" /> BOOKLO Хүргэлт
                </div>
                <p className="mt-1 text-xs text-[#4B5563]">
                  Төлбөр баталгаажсанаас хойш 24–48 цагт хүргэнэ ({formatMnt(catalog.shop.deliveryFeeMnt)}).
                </p>
              </div>
              <div className="rounded-2xl border-2 border-[#111827] bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#111827]">
                  <ShieldCheck className="h-4 w-4 text-[#FF5E3A]" /> Албан ёсны импорт
                </div>
                <p className="mt-1 text-xs text-[#4B5563]">
                  San Francisco Soap Company Mongolia · QPay & eBarimt баримттай.
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="mt-7 rounded-3xl border-2 border-[#111827] bg-white p-5 sm:p-6">
              <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#111827]">
                Дэлгэрэнгүй мэдээлэл
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#374151]">
                {product.description || product.shortDescription}
              </p>
              <ul className="mt-4 space-y-1.5 text-xs font-bold text-[#111827]">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#10B981]" /> АНУ-ын San Francisco Soap Company оригинал бүтээгдэхүүн
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#10B981]" /> Захиалга лавлах: {catalog.shop.phone}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-14 sm:mt-20">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="inline-block rounded-full border-2 border-[#111827] bg-[#FFB800] px-3 py-0.5 text-[10px] font-extrabold uppercase">
                  Төстэй үнэрүүд
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-[#111827] sm:text-3xl">
                  ТАНД БАС ТААЛАГДАХ САВАНГУУД
                </h2>
              </div>
              <Link
                href="/shop"
                className="text-xs font-extrabold text-[#2D3FE0] underline"
              >
                Бүгдийг үзэх →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Mobile Add-to-Bag Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-4 border-[#111827] bg-white px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-bold text-[#6B7280]">{product.name}</p>
            <p className="font-display text-base font-extrabold text-[#111827]">
              {formatMnt(price * quantity)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => addToCart(product.id, quantity, selectedOption, true)}
            style={{ backgroundColor: scent.bgHex, color: scent.textOnBg }}
            className="pop-btn ml-auto inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold"
          >
            <ShoppingBag className="h-4 w-4" /> Сагсанд нэмэх
          </button>
        </div>
      </div>
    </div>
  );
}
