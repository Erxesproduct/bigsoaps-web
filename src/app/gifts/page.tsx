import React from "react";
import type { Metadata } from "next";
import { Gift } from "lucide-react";
import { getGiftSets } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { BuildSoapBox } from "@/components/BuildSoapBox";

export const metadata: Metadata = {
  title: "Бэлгийн багцууд | San Francisco Soap Company Mongolia",
  description:
    "Төрсөн өдөр, тэмдэглэлт баярт зориулсан San Francisco Soap бэлгийн багцууд болон өөрийн 3-тай багц угсрах хэсэг.",
};

export default function GiftsPage() {
  const giftSets = getGiftSets();

  return (
    <div>
      {/* Vivid Header */}
      <section className="border-b-4 border-[#111827] bg-[#FFB800] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-white px-4 py-1 text-[11px] font-extrabold uppercase text-[#111827]">
            <Gift className="h-3.5 w-3.5 text-[#E93E83]" /> California Gift Shop
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-[#111827] sm:text-5xl">
            ХАЙРТАЙ ХҮНДЭЭ ӨНГӨЛӨГ БЭЛЭГ БАРИАРАЙ 🎁
          </h1>
          <p className="mt-3 max-w-2xl text-sm font-bold text-[#111827]/85 sm:text-base">
            Бэлэн угсарсан гоёмсог багцуудаас шууд сонгох эсвэл доорх интерактив хэсэгт дуртай 3 савангаа нийлүүлж өөрийн California Soap Box-оо бүтээгээрэй.
          </p>
        </div>
      </section>

      {/* Ready Gift Sets */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#111827] sm:text-3xl">
              БЭЛЭН БЭЛГИЙН БАГЦУУД ({giftSets.length})
            </h2>
            <p className="mt-1 text-xs font-semibold text-[#4B5563] sm:text-sm">
              bigsoaps.mn дээрх бүх бэлэн багцууд, яг бодит үнээрээ.
            </p>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {giftSets.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Interactive 3-Slot Box Builder */}
      <div className="border-t-4 border-[#111827]">
        <BuildSoapBox />
      </div>
    </div>
  );
}
