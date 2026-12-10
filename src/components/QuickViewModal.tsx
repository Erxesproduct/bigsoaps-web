"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { formatMnt, getEffectivePrice, getScentTheme } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct } = useStore();
  if (!quickViewProduct) return null;
  return (
    <QuickViewDialog
      key={quickViewProduct.id}
      product={quickViewProduct}
      onClose={() => setQuickViewProduct(null)}
    />
  );
}

function QuickViewDialog({
  product,
  onClose,
}: {
  product: NonNullable<ReturnType<typeof useStore>["quickViewProduct"]>;
  onClose: () => void;
}) {
  const { addToCart } = useStore();
  const [qty, setQty] = useState(1);
  const scent = getScentTheme(product.scentFamily);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#111827]/70 p-0 sm:p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90dvh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-t-3xl sm:rounded-3xl border-2 border-[#111827] bg-[#FFFDF7] shadow-[6px_6px_0px_#111827] md:grid-cols-2 pb-[env(safe-area-inset-bottom)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Хаах"
          className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#111827] bg-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div style={{ backgroundColor: scent.softBgHex }} className="p-5 flex items-center justify-center">
          {product.images[0] && (
            <img
              src={product.images[0]}
              alt={product.name}
              className="aspect-square w-full rounded-2xl border-2 border-[#111827] object-cover"
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7">
          <div>
            <span
              style={{ backgroundColor: scent.bgHex, color: scent.textOnBg }}
              className="inline-block rounded-full border-2 border-[#111827] px-3 py-0.5 text-[10px] font-extrabold"
            >
              {scent.emoji} {scent.nameMn}
            </span>
            <h2 className="mt-2.5 font-display text-xl font-extrabold text-[#111827]">
              {product.name}
            </h2>
            <p className="mt-2 font-display text-2xl font-extrabold text-[#FF5E3A]">
              {formatMnt(getEffectivePrice(product))}
            </p>
            <p className="mt-3 text-xs sm:text-sm text-[#4B5563] line-clamp-4">
              {product.shortDescription}
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center rounded-xl border-2 border-[#111827] bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Хасах"
                  className="px-3 py-2.5"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-extrabold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="Нэмэх"
                  className="px-3 py-2.5"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  addToCart(product.id, qty, undefined, true);
                  onClose();
                }}
                className="pop-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FFB800] py-3 text-xs font-extrabold uppercase text-[#111827]"
              >
                <ShoppingBag className="h-4 w-4" /> Сагсанд нэмэх
              </button>
            </div>
            <Link
              href={`/products/${product.slug}`}
              onClick={onClose}
              className="block text-center text-xs font-bold underline"
            >
              Бүрэн мэдээлэл үзэх →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
