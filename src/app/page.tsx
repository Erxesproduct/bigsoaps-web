import React from "react";
import Link from "next/link";
import { ArrowRight, Gift, Sparkles, Truck } from "lucide-react";
import {
  SCENT_LIST,
  catalog,
  getBestsellers,
  getGiftSets,
  getProductsInCategory,
  getRootCategories,
} from "@/lib/catalog";
import { ScentMoodHero } from "@/components/ScentMoodHero";
import { ProductCard } from "@/components/ProductCard";
import { ScentMatchQuiz } from "@/components/ScentMatchQuiz";
import { BuildSoapBox } from "@/components/BuildSoapBox";

const CATEGORY_COLORS = [
  { bg: "#FF5E3A", text: "#FFFFFF", emoji: "🫧" },
  { bg: "#2D3FE0", text: "#FFFFFF", emoji: "⚡" },
  { bg: "#FFB800", text: "#111827", emoji: "🎁" },
  { bg: "#00A896", text: "#FFFFFF", emoji: "🌊" },
  { bg: "#E93E83", text: "#FFFFFF", emoji: "🌺" },
  { bg: "#10B981", text: "#FFFFFF", emoji: "🌿" },
];

export default function HomePage() {
  const rootCategories = getRootCategories();
  const bestsellers = getBestsellers(8);
  const giftSets = getGiftSets().slice(0, 4);

  return (
    <div>
      {/* 1. Interactive 6-Scent Color-Shifting Hero */}
      <ScentMoodHero />

      {/* 2. Color-Blocked Category Bento Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#FFB800] px-3.5 py-1 text-[11px] font-extrabold uppercase">
              <Sparkles className="h-3.5 w-3.5" /> {rootCategories.length} Үндсэн ангилал
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#111827] sm:text-4xl">
              ӨНГӨЛӨГ АНГИЛЛУУДААС СОНГООРОЙ
            </h2>
          </div>
          <Link
            href="/shop"
            className="pop-btn inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#111827]"
          >
            Бүх {catalog.products.length} бүтээгдэхүүн <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3">
          {rootCategories.map((cat, idx) => {
            const color = CATEGORY_COLORS[idx % CATEGORY_COLORS.length];
            const items = getProductsInCategory(cat.id);
            const cover = cat.image || items[0]?.images[0];
            return (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.id}`}
                style={{ backgroundColor: color.bg, color: color.text }}
                className="pop-card group relative flex flex-col justify-between overflow-hidden rounded-3xl p-4 sm:p-6 min-h-[190px] sm:min-h-[220px]"
              >
                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-full border-2 border-[#111827] bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-[#111827]">
                      {color.emoji} {items.length} төрөл
                    </span>
                    <h3 className="mt-2.5 font-display text-base font-extrabold leading-snug sm:text-xl">
                      {cat.name}
                    </h3>
                  </div>
                  {cover && (
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-[#111827] bg-white sm:h-20 sm:w-20">
                      <img
                        src={cover}
                        alt={cat.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                  )}
                </div>

                <div className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold">
                  <span>Үзэх</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Bestsellers Grid */}
      <section className="border-t-4 border-[#111827] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-block rounded-full border-2 border-[#111827] bg-[#FF5E3A] px-3.5 py-1 text-[11px] font-extrabold uppercase text-white">
                🔥 Хамгийн эрэлттэй
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#111827] sm:text-4xl">
                БЕСТСЕЛЛЕР САВАН & БАГЦУУД
              </h2>
            </div>
            <Link
              href="/shop"
              className="pop-btn inline-flex items-center gap-2 self-start rounded-full bg-[#FFB800] px-5 py-2.5 text-xs font-extrabold text-[#111827]"
            >
              Дэлгүүр рүү орох <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Scent Match Quiz */}
      <ScentMatchQuiz />

      {/* 5. Interactive Build Your California Soap Box */}
      <BuildSoapBox />

      {/* 6. California Pop Editorial Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="pop-card overflow-hidden rounded-[2rem] bg-[#00A896] text-white">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#FFB800] px-3.5 py-1 text-[11px] font-extrabold uppercase text-[#111827]">
                ☀️ Made in California · Official Mongolia Store
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight sm:text-4xl">
                ЗҮГЭЭР НЭГ САВАН БИШ — ӨДӨР БҮРИЙН СЭТГЭЛ СЭРГЭЭХ ӨНГӨЛӨГ МЭДРЭМЖ!
              </h2>
              <p className="mt-3 text-sm font-medium text-white/95 leading-relaxed">
                San Francisco Soap Company-ийн том хэмжээтэй, удаан хэрэглэгдэх тансаг хөөсрөлттэй савангууд болон Man Bar цувралыг Улаанбаатар хотод BOOKLO хүргэлтээр 24–48 цагт хүлээн аваарай.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {SCENT_LIST.map((s) => (
                  <Link
                    key={s.key}
                    href={`/shop?scent=${s.key}`}
                    className="rounded-full border-2 border-[#111827] bg-white px-3 py-1 text-[11px] font-extrabold text-[#111827] hover:bg-[#FFFBEB]"
                  >
                    {s.emoji} {s.nameMn.split(" ")[0]}
                  </Link>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/scents"
                  className="pop-btn inline-flex items-center gap-2 rounded-full bg-[#111827] px-6 py-3 text-xs font-extrabold text-white"
                >
                  Үнэрүүдийг судлах <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/delivery"
                  className="pop-btn inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-extrabold text-[#111827]"
                >
                  <Truck className="h-4 w-4 text-[#00A896]" /> BOOKLO Хүргэлт
                </Link>
              </div>
            </div>

            <div className="relative h-72 border-t-4 border-[#111827] sm:h-96 lg:col-span-6 lg:h-full lg:border-t-0 lg:border-l-4">
              <img
                src="/images/editorial/california-pop-soaps.jpg"
                alt="San Francisco Soap Company California Pop artisan soaps"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Gift Sets Section */}
      {giftSets.length > 0 && (
        <section className="border-t-4 border-[#111827] bg-[#FFF0F6] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#E93E83] px-3.5 py-1 text-[11px] font-extrabold uppercase text-white">
                  <Gift className="h-3.5 w-3.5" /> Бэлгийн санал
                </span>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#111827] sm:text-4xl">
                  БЭЛЭН БЭЛГИЙН БАГЦУУД 🎁
                </h2>
              </div>
              <Link
                href="/gifts"
                className="pop-btn inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#111827]"
              >
                Бүх бэлгийн багц <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {giftSets.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
