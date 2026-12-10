"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist, hydrated } = useStore();
  const products = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="pop-card rounded-3xl bg-[#FFF0F6] p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#E93E83] px-3.5 py-1 text-[11px] font-extrabold uppercase text-white">
          <Heart className="h-3.5 w-3.5 fill-current" /> Хүслийн жагсаалт
        </span>
        <h1 className="mt-3 font-display text-2xl font-extrabold text-[#111827] sm:text-4xl">
          ХАДГАЛСАН САВАНГУУД ({products.length}) 💖
        </h1>
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm font-bold text-[#6B7280]">Ачаалж байна...</div>
      ) : products.length === 0 ? (
        <div className="pop-card mt-8 rounded-3xl bg-white p-10 text-center">
          <p className="text-4xl">💖</p>
          <h2 className="mt-3 font-display text-lg font-extrabold text-[#111827]">
            Хүслийн жагсаалт хоосон байна
          </h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Таалагдсан саван дээрх зүрхэн дээр дарж дараа нь авах бүтээгдэхүүнээ хадгалаарай.
          </p>
          <Link
            href="/shop"
            className="pop-btn mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF5E3A] px-6 py-3 text-xs font-extrabold text-white"
          >
            Бүтээгдэхүүн үзэх <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
