import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { CreditCard, MapPin, Phone, Receipt, Truck } from "lucide-react";
import { catalog, formatMnt } from "@/lib/catalog";
import { DELIVERY_ZONES, ORDER_STATUS_FLOW } from "@/lib/order-config";

export const metadata: Metadata = {
  title: "Хүргэлт & Төлбөр | San Francisco Soap Company Mongolia",
  description:
    "BOOKLO хүргэлтийн бүсүүд, 24–48 цагийн хүргэлтийн нөхцөл, захиалгын төлөвүүд, QPay ба eBarimt.",
};

export default function DeliveryPage() {
  const activeStatuses = ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled");

  return (
    <div>
      {/* Header */}
      <section className="border-b-4 border-[#111827] bg-[#00A896] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#FFB800] px-4 py-1 text-[11px] font-extrabold uppercase text-[#111827]">
            <Truck className="h-3.5 w-3.5" /> BOOKLO Delivery · 24–48 цаг
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
            ХҮРГЭЛТ, ТӨЛБӨР & ЗАХИАЛГЫН ТӨЛӨВ
          </h1>
          <p className="mt-3 max-w-2xl text-sm font-medium text-white/95 sm:text-base">
            {catalog.shop.deliveryPolicy}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-12">
        {/* Delivery Zones */}
        <section>
          <h2 className="font-display text-2xl font-extrabold text-[#111827] sm:text-3xl">
            1. ХҮРГЭЛТИЙН БҮСҮҮД БА ТАРИФ
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DELIVERY_ZONES.map((zone, idx) => (
              <div
                key={zone.code}
                className={`pop-card rounded-3xl p-6 ${
                  idx === 0 ? "bg-[#FFFBEB]" : "bg-[#EEF1FF]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#111827] bg-white px-3 py-0.5 text-[11px] font-extrabold text-[#111827]">
                      <MapPin className="h-3 w-3 text-[#FF5E3A]" /> {zone.provider}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-extrabold text-[#111827]">
                      {zone.nameMn}
                    </h3>
                  </div>
                  <span className="rounded-2xl border-2 border-[#111827] bg-[#FFB800] px-3.5 py-1.5 font-display text-base font-extrabold text-[#111827]">
                    {formatMnt(zone.feeMnt)}
                  </span>
                </div>
                <p className="mt-3 text-xs font-bold text-[#00A896]">{zone.estimatedTimeMn}</p>
                <p className="mt-1.5 text-sm text-[#374151]">{zone.coverageMn}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {zone.districts.map((d) => (
                    <span
                      key={d}
                      className="rounded-full border border-[#111827]/30 bg-white px-2.5 py-1 text-[11px] font-bold text-[#111827]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Order Status Lifecycle */}
        <section>
          <h2 className="font-display text-2xl font-extrabold text-[#111827] sm:text-3xl">
            2. ЗАХИАЛГЫН 6 ШАТ ДАМЖЛАГА
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeStatuses.map((st) => (
              <div key={st.code} className="pop-card rounded-2xl bg-white p-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#111827] bg-[#FF5E3A] font-display text-xs font-extrabold text-white">
                  {st.stepIndex}
                </span>
                <h3 className="mt-3 font-display text-sm font-extrabold text-[#111827]">
                  {st.labelMn}
                </h3>
                <p className="mt-1 text-xs text-[#4B5563] leading-relaxed">{st.descriptionMn}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Payment & eBarimt */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="pop-card rounded-3xl bg-white p-6">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#111827]">
              <CreditCard className="h-5 w-5 text-[#2D3FE0]" /> Төлбөрийн нөхцөл (QPay & Шилжүүлэг)
            </div>
            <p className="mt-3 text-sm text-[#374151] leading-relaxed">
              {catalog.shop.paymentPolicy} QPay QR болон Монголын бүх банкны апп (Хаан, Голомт, ХХБ, SocialPay, М Банк г.м)-аар шууд төлөх боломжтой.
            </p>
          </div>
          <div className="pop-card rounded-3xl bg-white p-6">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#111827]">
              <Receipt className="h-5 w-5 text-[#10B981]" /> НӨАТ-ын eBarimt (Хувь хүн / Байгууллага)
            </div>
            <p className="mt-3 text-sm text-[#374151] leading-relaxed">
              Захиалга бүрд хувь хүн (B2C) эсвэл 7 оронтой регистрийн дугаараар байгууллагын (B2B) eBarimt баримт олгох бүтэц бэлэн.
            </p>
          </div>
        </section>

        {/* Help CTA */}
        <div className="pop-card flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#1E1B4B] p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-xl font-extrabold">
              Хүргэлтийн талаар асуух зүйл байна уу?
            </h2>
            <p className="mt-1 text-xs text-white/80 sm:text-sm">
              Утас: {catalog.shop.phone} · Имэйл: {catalog.shop.email}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${catalog.shop.phone}`}
              className="pop-btn inline-flex items-center gap-2 rounded-full bg-[#FFB800] px-5 py-2.5 text-xs font-extrabold text-[#111827]"
            >
              <Phone className="h-4 w-4" /> {catalog.shop.phone}
            </a>
            <Link
              href="/orders"
              className="pop-btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#111827]"
            >
              Захиалга шалгах
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
