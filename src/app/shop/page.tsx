import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Бүх саван & бие арчилгаа | San Francisco Soap Company Mongolia",
  description:
    "San Francisco Soap Company Mongolia-ийн бүх анхилам саван, Man Bar, ямааны сүүтэй саван, бэлгийн багцууд.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm font-bold text-[#4B5563]">
          Бүтээгдэхүүнүүдийг ачаалж байна...
        </div>
      }
    >
      <ShopCatalogClient />
    </Suspense>
  );
}
