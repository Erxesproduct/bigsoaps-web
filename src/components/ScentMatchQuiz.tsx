"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ShoppingBag, Sparkles } from "lucide-react";
import {
  SCENT_LIST,
  formatMnt,
  getAllProducts,
  getEffectivePrice,
  getScentTheme,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ScentFamilyKey } from "@/lib/types";

export function ScentMatchQuiz() {
  const [selectedScent, setSelectedScent] = useState<ScentFamilyKey>("goat-milk");
  const [audience, setAudience] = useState<"all" | "women" | "men" | "gift">("all");
  const { addToCart } = useStore();

  const theme = getScentTheme(selectedScent);
  const matches = useMemo(() => {
    const all = getAllProducts();
    const filtered = all.filter((p) => {
      if (audience === "women" && p.audience !== "women") return false;
      if (audience === "men" && p.audience !== "men") return false;
      if (audience === "gift" && !p.isGiftSet) return false;
      return true;
    });
    const byScent = filtered.filter((p) => p.scentFamily === selectedScent);
    return (byScent.length > 0 ? byScent : filtered).slice(0, 4);
  }, [audience, selectedScent]);

  return (
    <section className="py-14 sm:py-22 bg-[#FFFBEB] border-y-4 border-[#111827]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#FFB800] px-4 py-1 text-[11px] font-extrabold uppercase">
            <Sparkles className="h-3.5 w-3.5" /> Interactive Scent Finder
          </span>
          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold text-[#111827]">
            ӨӨРТ ТОХИРОХ ҮНЭРЭЭ ОЛООРОЙ 🫧
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#4B5563]">
            Та ямар үнэрт дуртай вэ? Дуртай төрлөө сонгоод танд яг таарах California саван ба
            багцаа шууд хараарай!
          </p>
        </div>

        {/* Audience Filter */}
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {[
            { key: "all" as const, label: "✨ Бүгд" },
            { key: "women" as const, label: "🌺 Эмэгтэй" },
            { key: "men" as const, label: "⚡ Эрэгтэй (Man Bar)" },
            { key: "gift" as const, label: "🎁 Бэлэг болгох" },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setAudience(item.key)}
              className={`rounded-full border-2 border-[#111827] px-4 py-2 text-xs font-extrabold transition-all ${
                audience === item.key
                  ? "bg-[#111827] text-[#FFB800]"
                  : "bg-white text-[#111827] hover:bg-[#FFF1EC]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Colorful Scent Tiles */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {SCENT_LIST.map((scent) => {
            const active = scent.key === selectedScent;
            return (
              <button
                key={scent.key}
                type="button"
                onClick={() => setSelectedScent(scent.key)}
                style={{
                  backgroundColor: active ? scent.bgHex : "#FFFFFF",
                  color: active ? scent.textOnBg : "#111827",
                }}
                className={`rounded-2xl border-2 border-[#111827] p-3.5 text-left transition-all ${
                  active ? "shadow-[4px_4px_0px_#111827] -translate-y-0.5" : "hover:bg-[#FFFDF7]"
                }`}
              >
                <span className="text-2xl">{scent.emoji}</span>
                <p className="mt-2 font-display text-xs font-bold leading-snug">{scent.nameMn}</p>
              </button>
            );
          })}
        </div>

        {/* Vibrant Result Card */}
        <div
          style={{ backgroundColor: theme.softBgHex }}
          className="mt-8 rounded-3xl border-2 border-[#111827] p-5 sm:p-7 shadow-[6px_6px_0px_#111827]"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b-2 border-dashed border-[#111827]/20 pb-4">
            <div>
              <p className="font-display text-lg sm:text-2xl font-extrabold text-[#111827]">
                {theme.emoji} {theme.nameMn}
              </p>
              <p className="text-xs sm:text-sm text-[#374151]">{theme.notesMn}</p>
            </div>
            <Link
              href={`/shop?scent=${selectedScent}`}
              style={{ backgroundColor: theme.bgHex, color: theme.textOnBg }}
              className="pop-btn shrink-0 rounded-full px-5 py-2 text-xs font-extrabold self-start sm:self-auto"
            >
              Бүгдийг харах →
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {matches.map((p) => (
              <div
                key={p.id}
                className="flex flex-col justify-between rounded-2xl border-2 border-[#111827] bg-white p-3"
              >
                <div>
                  <Link
                    href={`/products/${p.slug}`}
                    className="block aspect-square overflow-hidden rounded-xl border border-[#111827]/15"
                  >
                    {p.images[0] && (
                      <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                    )}
                  </Link>
                  <Link href={`/products/${p.slug}`}>
                    <h3 className="mt-2.5 font-display text-xs sm:text-sm font-bold leading-snug text-[#111827] line-clamp-2">
                      {p.name}
                    </h3>
                  </Link>
                  <p className="mt-1 font-display text-sm font-extrabold text-[#FF5E3A]">
                    {formatMnt(getEffectivePrice(p))}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(p.id, 1, undefined, true)}
                  className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-[#111827] bg-[#111827] py-2 text-[10.5px] font-extrabold text-[#FFB800] hover:bg-[#FF5E3A] hover:text-white"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Сагсанд
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
