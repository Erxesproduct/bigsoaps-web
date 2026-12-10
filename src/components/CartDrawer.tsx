"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    if (!cartDrawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [cartDrawerOpen, setCartDrawerOpen]);

  if (!cartDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111827]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Сагс"
      onClick={() => setCartDrawerOpen(false)}
    >
      <div
        className="flex h-[100dvh] w-full max-w-md flex-col bg-[#FFFDF7] border-l-2 border-[#111827]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-[#111827] bg-[#FFB800] px-5 py-4">
          <h2 className="font-display text-lg font-extrabold text-[#111827]">
            Таны сагс ({cartCount}) 🫧
          </h2>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Хаах"
            className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#111827] bg-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {cart.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag className="mx-auto h-10 w-10 text-[#FF5E3A]" />
              <p className="mt-4 font-display text-lg font-bold">Сагс хоосон байна</p>
              <Link
                href="/shop"
                onClick={() => setCartDrawerOpen(false)}
                className="pop-btn mt-6 inline-block rounded-2xl bg-[#FF5E3A] px-6 py-3 text-xs font-extrabold text-white"
              >
                Савангууд үзэх
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.map((item) => {
                const p = getProductById(item.productId);
                if (!p) return null;
                const price = getEffectivePrice(p);
                return (
                  <li
                    key={`${item.productId}-${item.selectedOption || "def"}`}
                    className="flex gap-3 rounded-2xl border-2 border-[#111827] bg-white p-3"
                  >
                    <Link
                      href={`/products/${p.slug}`}
                      onClick={() => setCartDrawerOpen(false)}
                      className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#111827]/20"
                    >
                      {p.images[0] && (
                        <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                      )}
                    </Link>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${p.slug}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="font-display text-xs font-bold leading-snug line-clamp-2"
                        >
                          {p.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(p.id, item.selectedOption)}
                          aria-label="Устгах"
                          className="text-[#6B7280] hover:text-[#FF5E3A]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center rounded-xl border-2 border-[#111827]">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(p.id, item.quantity - 1, item.selectedOption)
                            }
                            aria-label="Хасах"
                            className="px-2 py-1"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-extrabold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(p.id, item.quantity + 1, item.selectedOption)
                            }
                            aria-label="Нэмэх"
                            className="px-2 py-1"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-display text-sm font-extrabold text-[#FF5E3A]">
                          {formatMnt(price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t-2 border-[#111827] bg-[#FFFBEB] px-5 py-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Барааны дүн</span>
                <span className="font-bold">{formatMnt(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-xs text-[#4B5563]">
                <span>BOOKLO хүргэлт (24–48 цаг)</span>
                <span>6,000₮</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#111827]/20 font-display text-base font-extrabold">
                <span>Нийт</span>
                <span className="text-[#FF5E3A]">{formatMnt(cartSubtotal + 6000)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              onClick={() => setCartDrawerOpen(false)}
              className="pop-btn flex w-full items-center justify-center gap-2 rounded-2xl bg-[#111827] py-3.5 text-xs font-extrabold uppercase text-[#FFB800]"
            >
              Захиалга баталгаажуулах <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
