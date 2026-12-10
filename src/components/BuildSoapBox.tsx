"use client";

import React, { useMemo, useState } from "react";
import { Gift, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatMnt, getAllProducts, getEffectivePrice, getScentTheme } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function BuildSoapBox() {
  const products = useMemo(
    () => getAllProducts().filter((p) => !p.isGiftSet).slice(0, 12),
    []
  );
  const [pickedIds, setPickedIds] = useState<number[]>(() =>
    products.slice(0, 2).map((p) => p.id)
  );
  const { addMultipleToCart } = useStore();

  const togglePick = (id: number) => {
    setPickedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const pickedProducts = pickedIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const totalPrice = pickedProducts.reduce((sum, p) => sum + getEffectivePrice(p), 0);

  return (
    <section className="py-14 sm:py-22 bg-[#EEF1FF] border-b-4 border-[#111827]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Box Visualizer */}
          <div className="lg:col-span-5 pop-card rounded-3xl bg-white p-5 sm:p-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#E93E83] px-3.5 py-1 text-[10px] font-extrabold uppercase text-white">
              <Gift className="h-3.5 w-3.5" /> Build Your California Box
            </span>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#111827]">
              ӨӨРИЙН 3-ТАЙ БЭЛГИЙН БАГЦАА УГСРААРАЙ!
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#4B5563]">
              Баруун талаас дуртай 3 саван, биеийн тос эсвэл үнэртэнээ сонгоод 1 даралтаар сагсанд
              нэмээрэй (бодит үнийн яг нийлбэрээр).
            </p>

            {/* 3 Visual Slots */}
            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {[0, 1, 2].map((slot) => {
                const item = pickedProducts[slot];
                return (
                  <div
                    key={slot}
                    className={`relative aspect-square rounded-2xl border-2 border-dashed border-[#111827] overflow-hidden flex items-center justify-center ${
                      item ? "bg-white border-solid" : "bg-[#FFFDF7]"
                    }`}
                  >
                    {item ? (
                      <>
                        {item.images[0] && (
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => togglePick(item.id)}
                          aria-label="Хасах"
                          className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#111827] bg-white text-[#111827] hover:bg-[#FF5E3A] hover:text-white"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </>
                    ) : (
                      <div className="text-center p-2">
                        <Plus className="mx-auto h-5 w-5 text-[#9CA3AF]" />
                        <span className="text-[10px] font-bold text-[#6B7280]">Сонголт {slot + 1}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 border-t-2 border-dashed border-[#111827]/20 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#4B5563]">
                  Сонгосон ({pickedProducts.length}/3):
                </span>
                <span className="font-display text-xl font-extrabold text-[#2D3FE0]">
                  {formatMnt(totalPrice)}
                </span>
              </div>
              <button
                type="button"
                disabled={pickedProducts.length === 0}
                onClick={() => addMultipleToCart(pickedProducts.map((p) => p.id))}
                className="pop-btn mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FFB800] py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#111827] disabled:opacity-50"
              >
                <ShoppingBag className="h-4 w-4" />
                Багцаар нь сагсанд нэмэх
              </button>
            </div>
          </div>

          {/* Right Pickable Products */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {products.map((p) => {
              const selected = pickedIds.includes(p.id);
              const scent = getScentTheme(p.scentFamily);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => togglePick(p.id)}
                  className={`rounded-2xl border-2 border-[#111827] p-2.5 text-left transition-all ${
                    selected
                      ? "bg-[#FFB800] shadow-[4px_4px_0px_#111827] -translate-y-0.5"
                      : "bg-white hover:bg-[#FFFDF7]"
                  }`}
                >
                  <div className="relative aspect-square overflow-hidden rounded-xl border border-[#111827]/20 bg-white">
                    {p.images[0] && (
                      <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                    )}
                    <span className="absolute top-1.5 left-1.5 rounded-full bg-white/95 px-1.5 py-0.5 text-xs">
                      {scent.emoji}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-[11px] font-bold leading-snug text-[#111827] line-clamp-2">
                    {p.name}
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-[#111827]">
                    {formatMnt(getEffectivePrice(p))}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
