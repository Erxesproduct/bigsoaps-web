"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Package, Search } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { getOrderStatusMeta } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";

export default function OrdersPage() {
  const { orders, hydrated } = useStore();
  const [lookupCode, setLookupCode] = useState("");
  const router = useRouter();

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupCode.trim()) return;
    router.push(`/orders/${encodeURIComponent(lookupCode.trim().toUpperCase())}`);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="pop-card rounded-3xl bg-[#00A896] p-6 text-white sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#FFB800] px-3.5 py-1 text-[11px] font-extrabold uppercase text-[#111827]">
          <Package className="h-3.5 w-3.5" /> Захиалгын хяналт
        </span>
        <h1 className="mt-3 font-display text-2xl font-extrabold sm:text-4xl">
          МИНИЙ ЗАХИАЛГУУД
        </h1>
        <form onSubmit={handleLookup} className="mt-5 flex max-w-md gap-2">
          <input
            type="text"
            value={lookupCode}
            onChange={(e) => setLookupCode(e.target.value)}
            placeholder="Захиалгын дугаар (жишээ: SF-20261210-...)"
            className="flex-1 rounded-full border-2 border-[#111827] bg-white px-4 py-2.5 text-base sm:text-sm font-bold text-[#111827] placeholder:text-[#6B7280]"
          />
          <button
            type="submit"
            className="pop-btn inline-flex items-center gap-1.5 rounded-full bg-[#111827] px-5 py-2.5 text-xs font-extrabold text-white"
          >
            <Search className="h-4 w-4" /> Хайх
          </button>
        </form>
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm font-bold text-[#6B7280]">Ачаалж байна...</div>
      ) : orders.length === 0 ? (
        <div className="pop-card mt-8 rounded-3xl bg-white p-10 text-center">
          <p className="text-4xl">📦</p>
          <h2 className="mt-3 font-display text-lg font-extrabold text-[#111827]">
            Одоогоор захиалга хийгдээгүй байна
          </h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Захиалга хийсний дараа таны QPay төлбөр, eBarimt баримт болон BOOKLO хүргэлтийн явц энд харагдана.
          </p>
          <Link
            href="/shop"
            className="pop-btn mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF5E3A] px-6 py-3 text-xs font-extrabold text-white"
          >
            Дэлгүүр үзэх <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => {
            const st = getOrderStatusMeta(order.status);
            return (
              <Link
                key={order.orderNumber}
                href={`/orders/${encodeURIComponent(order.orderNumber)}`}
                className="pop-card block rounded-3xl bg-white p-5 hover:bg-[#FFFDF7]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-display text-base font-extrabold text-[#111827]">
                      {order.orderNumber}
                    </span>
                    <p className="text-xs font-semibold text-[#6B7280]">
                      {new Date(order.createdAt).toLocaleString("mn-MN")} · {order.items.length} төрлийн бараа
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border-2 border-[#111827] bg-[#FFB800] px-3 py-1 text-[11px] font-extrabold text-[#111827]">
                      {st.labelMn}
                    </span>
                    <span className="font-display text-base font-extrabold text-[#111827]">
                      {formatMnt(order.totalMnt)}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
