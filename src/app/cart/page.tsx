"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import {
  catalog,
  formatMnt,
  getEffectivePrice,
  getProductById,
  getScentTheme,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart, clearCart, hydrated } =
    useStore();

  const items = cart
    .map((ci) => {
      const product = getProductById(ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const deliveryFee = items.length > 0 ? catalog.shop.deliveryFeeMnt : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#FFB800] px-3.5 py-1 text-[11px] font-extrabold uppercase">
            <ShoppingBag className="h-3.5 w-3.5" /> Миний сагс
          </span>
          <h1 className="mt-3 font-display text-2xl font-extrabold text-[#111827] sm:text-4xl">
            ХУДАЛДАН АВАХ САГС 🫧
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-extrabold text-[#E93E83] underline"
          >
            Сагс хоослох
          </button>
        )}
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm font-bold text-[#6B7280]">Ачаалж байна...</div>
      ) : items.length === 0 ? (
        <div className="pop-card mt-8 rounded-3xl bg-white p-10 text-center">
          <p className="text-4xl">🫧</p>
          <h2 className="mt-3 font-display text-lg font-extrabold text-[#111827]">
            Таны сагс хоосон байна
          </h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Өнгөлөг California саван ба бэлгийн багцуудаас сонгож нэмээрэй.
          </p>
          <Link
            href="/shop"
            className="pop-btn mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF5E3A] px-6 py-3 text-xs font-extrabold text-white"
          >
            Дэлгүүр рүү буцах <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Items List */}
          <div className="space-y-4 lg:col-span-8">
            {items.map(({ product, quantity, selectedOption }) => {
              const unitPrice = getEffectivePrice(product);
              const scent = getScentTheme(product.scentFamily);
              return (
                <div
                  key={`${product.id}-${selectedOption || ""}`}
                  className="pop-card flex gap-4 rounded-2xl bg-white p-4"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    style={{ backgroundColor: scent.softBgHex }}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border-2 border-[#111827]"
                  >
                    {product.images[0] && (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <span
                        style={{ backgroundColor: scent.softBgHex }}
                        className="inline-block rounded-full border border-[#111827] px-2 py-0.5 text-[10px] font-extrabold text-[#111827]"
                      >
                        {scent.emoji} {scent.nameMn}
                      </span>
                      <Link
                        href={`/products/${product.slug}`}
                        className="mt-1 block font-bold text-sm text-[#111827] hover:text-[#FF5E3A] line-clamp-2"
                      >
                        {product.name}
                      </Link>
                      {selectedOption && (
                        <p className="text-xs font-semibold text-[#6B7280]">Сонголт: {selectedOption}</p>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-full border-2 border-[#111827] bg-white">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, quantity - 1, selectedOption)}
                          className="flex h-8 w-8 items-center justify-center"
                          aria-label="Хасах"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-extrabold">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, quantity + 1, selectedOption)}
                          className="flex h-8 w-8 items-center justify-center"
                          aria-label="Нэмэх"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-display text-sm font-extrabold text-[#111827]">
                          {formatMnt(unitPrice * quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id, selectedOption)}
                          className="text-[#9CA3AF] hover:text-[#E93E83]"
                          aria-label="Устгах"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary Box */}
          <aside className="lg:col-span-4">
            <div className="pop-card sticky top-24 rounded-3xl bg-[#FFFBEB] p-6">
              <h2 className="font-display text-lg font-extrabold text-[#111827]">
                ЗАХИАЛГЫН НИЙТ ДҮН
              </h2>
              <div className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between font-semibold text-[#374151]">
                  <span>Барааны дүн</span>
                  <span>{formatMnt(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between font-semibold text-[#374151]">
                  <span>BOOKLO хүргэлт</span>
                  <span>{formatMnt(deliveryFee)}</span>
                </div>
                <div className="border-t-2 border-[#111827] pt-3 flex justify-between font-display text-lg font-extrabold text-[#111827]">
                  <span>Нийт төлөх</span>
                  <span>{formatMnt(cartSubtotal + deliveryFee)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="pop-btn mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5E3A] py-3.5 text-sm font-extrabold text-white"
              >
                Захиалга баталгаажуулах <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/shop"
                className="mt-3 block text-center text-xs font-extrabold text-[#2D3FE0] underline"
              >
                Нэмж бүтээгдэхүүн сонгох
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
