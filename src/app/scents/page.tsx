import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Sparkles } from "lucide-react";
import { SCENT_LIST, getProductsByScent } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Үнэрийн цуглуулга | San Francisco Soap Company Mongolia",
  description:
    "Brazilian Sun, Waterlily, Sweet Musk, Goat Milk Mango, Man Bar, Jasmine Sandalwood үнэрийн төрлүүд.",
};

export default function ScentsPage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="border-b-4 border-[#111827] bg-[#E93E83] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#FFB800] px-4 py-1 text-[11px] font-extrabold uppercase text-[#111827]">
            <Sparkles className="h-3.5 w-3.5" /> 6 California Scent Worlds
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
            ҮНЭР БҮР — ӨӨРИЙН ӨНГӨ, ӨӨРИЙН МЭДРЭМЖ 🫧
          </h1>
          <p className="mt-3 max-w-2xl text-sm font-medium text-white/95 sm:text-base">
            San Francisco Soap Company-ийн үнэрүүд халуун орны нарлаг ванилаас эхлээд далайн сэвшээ, цөцгийлөг ямааны сүү, хүчирхэг Man Bar хүртэл 6 өөр ертөнцөд хуваагддаг.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {SCENT_LIST.map((scent) => (
              <a
                key={scent.key}
                href={`#scent-${scent.key}`}
                style={{ backgroundColor: scent.bgHex, color: scent.textOnBg }}
                className="pop-btn rounded-full px-4 py-2 text-xs font-extrabold"
              >
                {scent.emoji} {scent.nameMn}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Color-Blocked Sections per Scent Family */}
      <div className="divide-y-4 divide-[#111827]">
        {SCENT_LIST.map((scent) => {
          const items = getProductsByScent(scent.key);
          return (
            <section
              key={scent.key}
              id={`scent-${scent.key}`}
              style={{ backgroundColor: scent.softBgHex }}
              className="py-12 sm:py-16"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <span
                      style={{ backgroundColor: scent.bgHex, color: scent.textOnBg }}
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] px-4 py-1 text-xs font-extrabold"
                    >
                      {scent.emoji} {scent.nameEn}
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-extrabold text-[#111827] sm:text-3xl">
                      {scent.nameMn}
                    </h2>
                    <p className="mt-1.5 max-w-xl text-sm font-semibold text-[#374151]">
                      {scent.notesMn} — {scent.vibeMn}.
                    </p>
                  </div>

                  <Link
                    href={`/shop?scent=${scent.key}`}
                    style={{ backgroundColor: scent.bgHex, color: scent.textOnBg }}
                    className="pop-btn inline-flex items-center gap-2 self-start rounded-full px-5 py-2.5 text-xs font-extrabold"
                  >
                    Бүх {items.length} бүтээгдэхүүн <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                {items.length > 0 && (
                  <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
                    {items.slice(0, 4).map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
