"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBag, Sparkles } from "lucide-react";
import {
  SCENT_LIST,
  formatMnt,
  getEffectivePrice,
  getProductsByScent,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ScentFamilyKey } from "@/lib/types";

export function ScentMoodHero() {
  const [activeScent, setActiveScent] = useState<ScentFamilyKey>("brazilian-sun");
  const { addToCart } = useStore();

  const theme = useMemo(
    () => SCENT_LIST.find((s) => s.key === activeScent) || SCENT_LIST[0],
    [activeScent]
  );

  const scentProducts = useMemo(() => {
    const matched = getProductsByScent(activeScent);
    return matched.slice(0, 3);
  }, [activeScent]);

  const leadProduct = scentProducts[0];

  return (
    <section
      style={{ backgroundColor: theme.bgHex, color: theme.textOnBg }}
      className="relative overflow-hidden border-b-4 border-[#111827] transition-colors duration-500"
    >
      {/* Playful Floating Translucent Soap Bubbles */}
      <motion.div
        animate={{ y: [0, -16, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-12 right-[12%] h-40 w-40 rounded-full border-2 border-white/35 bg-white/15 backdrop-blur-xs"
      />
      <motion.div
        animate={{ y: [0, 14, 0], x: [0, 8, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-10 left-[6%] h-24 w-24 rounded-full border-2 border-white/30 bg-white/15"
      />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-[46%] h-14 w-14 rounded-full border-2 border-white/40 bg-white/20 hidden lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8">
        {/* Interactive Scent Mood Switcher Bar */}
        <div className="mb-7 sm:mb-10">
          <p className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.22em] opacity-90 mb-2.5">
            🌈 Үнэр сонгоод өнгө өөрчилж үзээрэй · Click a Scent Mood:
          </p>
          <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap pb-1">
            {SCENT_LIST.map((scent) => {
              const active = scent.key === activeScent;
              return (
                <button
                  key={scent.key}
                  type="button"
                  onClick={() => setActiveScent(scent.key)}
                  className={`shrink-0 rounded-full border-2 border-[#111827] px-4 py-2 text-xs font-extrabold transition-all ${
                    active
                      ? "bg-[#111827] text-[#FFB800] shadow-[3px_3px_0px_rgba(255,255,255,0.85)] -translate-y-0.5"
                      : "bg-white text-[#111827] hover:bg-[#FFFDF7]"
                  }`}
                >
                  {scent.emoji} {scent.nameMn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Bold California Typography */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111827] bg-white px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#111827] shadow-[3px_3px_0px_#111827]">
              <Sparkles className="h-3.5 w-3.5 text-[#FF5E3A]" />
              San Francisco Soap Co. Mongolia
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeScent}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-3"
              >
                <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.06] tracking-tight">
                  {theme.emoji} {theme.nameMn}
                </h1>
                <p className="text-sm sm:text-base font-bold opacity-95">{theme.nameEn}</p>
                <p className="max-w-lg text-sm sm:text-base leading-relaxed opacity-90">
                  {theme.notesMn} — {theme.vibeMn}. Америкийн Калифорнийн том хэмжээтэй, удаан
                  хэрэглэгдэх тансаг хөөсрөлттэй саван ба бие арчилгаа!
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/shop?scent=${activeScent}`}
                className="pop-btn inline-flex items-center gap-2 rounded-2xl bg-[#111827] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#FFB800]"
              >
                Энэ үнэрийн бүх бараа ({scentProducts.length}+)
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/gifts"
                className="pop-btn inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#111827]"
              >
                🎁 Бэлгийн хайрцаг угсрах
              </Link>
            </div>
          </div>

          {/* Right Colorful Spotlight Card + Mini Swatches */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              {leadProduct && (
                <motion.div
                  key={leadProduct.id}
                  initial={{ opacity: 0, scale: 0.96, rotate: -1 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="pop-card rounded-3xl bg-[#FFFDF7] p-4 sm:p-5 text-[#111827]"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
                    <Link
                      href={`/products/${leadProduct.slug}`}
                      className="sm:col-span-6 relative aspect-square overflow-hidden rounded-2xl border-2 border-[#111827] bg-white"
                    >
                      {leadProduct.images[0] && (
                        <img
                          src={leadProduct.images[0]}
                          alt={leadProduct.name}
                          className="h-full w-full object-cover"
                        />
                      )}
                      {leadProduct.discountPercent && (
                        <span className="absolute top-3 left-3 rounded-full border-2 border-[#111827] bg-[#FFB800] px-2.5 py-0.5 text-xs font-extrabold text-[#111827]">
                          -{leadProduct.discountPercent}%
                        </span>
                      )}
                    </Link>

                    <div className="sm:col-span-6 flex flex-col justify-between space-y-3.5">
                      <div>
                        <span
                          style={{ backgroundColor: theme.bgHex, color: theme.textOnBg }}
                          className="inline-block rounded-full border-2 border-[#111827] px-3 py-0.5 text-[10px] font-extrabold uppercase"
                        >
                          {leadProduct.categoryName}
                        </span>
                        <Link href={`/products/${leadProduct.slug}`}>
                          <h2 className="mt-2 font-display text-lg sm:text-xl font-bold leading-snug text-[#111827] hover:text-[#FF5E3A] line-clamp-3">
                            {leadProduct.name}
                          </h2>
                        </Link>
                        <div className="mt-2.5 flex items-baseline gap-2">
                          <span className="font-display text-xl font-extrabold text-[#111827]">
                            {formatMnt(getEffectivePrice(leadProduct))}
                          </span>
                          {leadProduct.salePrice && (
                            <span className="text-xs font-bold text-[#6B7280] line-through">
                              {formatMnt(leadProduct.price)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => addToCart(leadProduct.id, 1, undefined, true)}
                          className="pop-btn flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFB800] py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#111827]"
                        >
                          <ShoppingBag className="h-4 w-4" />
                          Сагсанд нэмэх
                        </button>
                        <Link
                          href={`/products/${leadProduct.slug}`}
                          className="text-center text-xs font-bold underline text-[#111827] hover:text-[#FF5E3A]"
                        >
                          Дэлгэрэнгүй үзэх →
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Sibling items in same scent */}
                  {scentProducts.length > 1 && (
                    <div className="mt-4 pt-3.5 border-t-2 border-dashed border-[#111827]/20 flex items-center gap-2.5 overflow-x-auto no-scrollbar">
                      <span className="shrink-0 text-[10px] font-extrabold uppercase text-[#6B7280]">
                        Ижил үнэр:
                      </span>
                      {scentProducts.slice(1).map((sib) => (
                        <Link
                          key={sib.id}
                          href={`/products/${sib.slug}`}
                          className="shrink-0 flex items-center gap-2 rounded-xl border-2 border-[#111827] bg-white px-2.5 py-1.5 text-[11px] font-bold hover:bg-[#FFFBEB]"
                        >
                          {sib.images[0] && (
                            <img
                              src={sib.images[0]}
                              alt=""
                              className="h-7 w-7 rounded-lg object-cover"
                            />
                          )}
                          <span className="max-w-[130px] truncate">{sib.name}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
