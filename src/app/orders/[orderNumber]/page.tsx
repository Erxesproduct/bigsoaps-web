"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Printer, QrCode, Receipt, Truck } from "lucide-react";
import { catalog, formatMnt } from "@/lib/catalog";
import { ORDER_STATUS_FLOW, getOrderStatusMeta } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type { StoredOrder } from "@/lib/types";

export default function OrderReceiptPage() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = decodeURIComponent(params.orderNumber || "");
  const { getOrderByNumber, hydrated } = useStore();
  const localOrder = getOrderByNumber(orderNumber);

  const [fetchedOrder, setFetchedOrder] = useState<StoredOrder | null>(null);
  const [fetchDone, setFetchDone] = useState(false);

  useEffect(() => {
    if (!hydrated || localOrder || !orderNumber) return;
    let active = true;
    fetch(`/api/orders?orderNumber=${encodeURIComponent(orderNumber)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; order?: StoredOrder } | null) => {
        if (active && data?.ok && data.order) {
          setFetchedOrder(data.order);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setFetchDone(true);
      });
    return () => {
      active = false;
    };
  }, [hydrated, localOrder, orderNumber]);

  const order = localOrder ?? fetchedOrder;

  if (!hydrated || (!order && !fetchDone)) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm font-bold text-[#6B7280]">
        Захиалгын баримтыг ачаалж байна...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <div className="pop-card rounded-3xl bg-white p-10 text-center">
          <p className="text-4xl">🔍</p>
          <h1 className="mt-3 font-display text-xl font-extrabold text-[#111827]">
            {orderNumber} дугаартай захиалга олдсонгүй
          </h1>
          <Link
            href="/orders"
            className="pop-btn mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF5E3A] px-6 py-3 text-xs font-extrabold text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Захиалгууд руу буцах
          </Link>
        </div>
      </div>
    );
  }

  const currentMeta = getOrderStatusMeta(order.status);
  const timeline = ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled");

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/orders"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2D3FE0] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Бүх захиалгууд
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="pop-btn inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#111827]"
        >
          <Printer className="h-4 w-4" /> Баримт хэвлэх
        </button>
      </div>

      {/* Confirmation Header */}
      <div className="pop-card rounded-3xl bg-[#10B981] p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-white px-3.5 py-1 text-[11px] font-extrabold text-[#111827]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" /> {currentMeta.labelMn}
            </span>
            <h1 className="mt-3 font-display text-2xl font-extrabold sm:text-4xl">
              ЗАХИАЛГА {order.orderNumber}
            </h1>
            <p className="mt-1 text-xs font-semibold text-white/90">
              Үүссэн огноо: {new Date(order.createdAt).toLocaleString("mn-MN")} ·{" "}
              {order.deliveryProvider} ({order.estimatedDelivery})
            </p>
          </div>
          <div className="rounded-2xl border-2 border-[#111827] bg-[#FFB800] px-4 py-2.5 text-right text-[#111827]">
            <p className="text-[10px] font-extrabold uppercase">Нийт дүн</p>
            <p className="font-display text-xl font-extrabold">{formatMnt(order.totalMnt)}</p>
          </div>
        </div>
      </div>

      {/* 6-Step Status Timeline */}
      <section className="pop-card mt-6 rounded-3xl bg-white p-5 sm:p-6">
        <h2 className="flex items-center gap-2 font-display text-sm font-extrabold uppercase text-[#111827]">
          <Truck className="h-4 w-4 text-[#00A896]" /> Хүргэлтийн явц
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {timeline.map((step) => {
            const reached = currentMeta.stepIndex >= step.stepIndex;
            return (
              <div
                key={step.code}
                className={`rounded-2xl border-2 border-[#111827] p-3 ${
                  reached ? "bg-[#E8FAF7]" : "bg-[#F9FAFB] opacity-65"
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#111827] text-[11px] font-extrabold ${
                    reached ? "bg-[#00A896] text-white" : "bg-white text-[#6B7280]"
                  }`}
                >
                  {step.stepIndex}
                </span>
                <p className="mt-2 text-xs font-extrabold text-[#111827] leading-snug">
                  {step.labelMn}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* QPay / Payment Box */}
        <section className="pop-card rounded-3xl bg-[#EEF1FF] p-5 sm:p-6 lg:col-span-6">
          <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#111827]">
            <QrCode className="h-5 w-5 text-[#2D3FE0]" /> ТӨЛБӨРИЙН МЭДЭЭЛЭЛ
          </h2>
          {order.qpayInvoice ? (
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl border-2 border-[#111827] bg-white p-4">
                <p className="text-[11px] font-extrabold uppercase text-[#2D3FE0]">
                  QPay Invoice · {order.qpayInvoice.mode === "live" ? "Live" : "Architecture Preview"}
                </p>
                <p className="mt-1 font-mono text-xs font-bold text-[#111827]">
                  ID: {order.qpayInvoice.invoiceId}
                </p>
                {order.qpayInvoice.qrImageUrl ? (
                  <img
                    src={order.qpayInvoice.qrImageUrl}
                    alt="QPay QR"
                    className="mx-auto mt-3 h-40 w-40 rounded-xl border border-[#111827]"
                  />
                ) : (
                  <div className="mt-3 rounded-xl border-2 border-dashed border-[#111827] bg-[#FFFBEB] p-3 text-xs font-semibold text-[#374151]">
                    QR Payload: <span className="break-all font-mono">{order.qpayInvoice.qrText}</span>
                    <p className="mt-1.5 text-[11px] text-[#6B7280]">
                      (QPay мерчант эрх erxes 3.0 дээр холбогдмогц жинхэнэ QR зураг шууд гарна.)
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {order.qpayInvoice.deepLinks.slice(0, 6).map((dl) => (
                  <a
                    key={dl.name}
                    href={dl.link}
                    className="rounded-xl border-2 border-[#111827] bg-white px-3 py-2 text-center text-xs font-extrabold text-[#111827] hover:bg-[#FFB800]"
                  >
                    {dl.description}
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border-2 border-[#111827] bg-white p-4 text-sm text-[#374151]">
              <p className="font-extrabold text-[#111827]">Дансны шилжүүлэг</p>
              <p className="mt-1 text-xs">
                Гүйлгээний утга дээр <strong className="text-[#111827]">{order.orderNumber}</strong>{" "}
                дугаарыг бичиж шилжүүлнэ үү. Лавлах утас: {catalog.shop.phone}.
              </p>
            </div>
          )}
        </section>

        {/* eBarimt Box */}
        <section className="pop-card rounded-3xl bg-[#FFFBEB] p-5 sm:p-6 lg:col-span-6">
          <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#111827]">
            <Receipt className="h-5 w-5 text-[#10B981]" /> eBarimt БАРИМТ
          </h2>
          <div className="mt-4 rounded-2xl border-2 border-[#111827] bg-white p-4 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="font-bold text-[#6B7280]">Төрөл</span>
              <span className="font-extrabold text-[#111827]">
                {order.ebarimt.type === "organization" ? "Байгууллага (B2B)" : "Хувь хүн (B2C)"}
              </span>
            </div>
            {order.ebarimt.companyRegister && (
              <div className="flex justify-between">
                <span className="font-bold text-[#6B7280]">Байгууллагын РД</span>
                <span className="font-extrabold text-[#111827]">{order.ebarimt.companyRegister}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="font-bold text-[#6B7280]">ДДТД</span>
              <span className="font-mono font-extrabold text-[#111827]">{order.ebarimt.ddtd}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold text-[#6B7280]">НӨАТ (10%)</span>
              <span className="font-extrabold text-[#111827]">
                {formatMnt(order.ebarimt.vatAmountMnt)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold text-[#6B7280]">Нийт дүн</span>
              <span className="font-extrabold text-[#111827]">
                {formatMnt(order.ebarimt.totalAmountMnt)}
              </span>
            </div>
            <div className="rounded-xl border border-dashed border-[#111827] bg-[#ECFDF5] p-2.5 text-[11px] font-semibold text-[#065F46]">
              Төлөв:{" "}
              {order.ebarimt.status === "issued"
                ? "Баримт амжилттай бүртгэгдсэн"
                : "PosAPI тохиргоо хүлээгдэж байна (Architecture Preview)"}
            </div>
          </div>

          {/* Delivery Recipient */}
          <div className="mt-4 rounded-2xl border-2 border-[#111827] bg-white p-4 text-xs space-y-1">
            <p className="font-extrabold uppercase text-[#FF5E3A]">Хүлээн авагч</p>
            <p className="font-extrabold text-[#111827]">
              {order.customer.fullName} · {order.customer.phone}
            </p>
            <p className="text-[#374151]">
              {order.customer.city}, {order.customer.district}, {order.customer.addressLine}
            </p>
            {order.customer.notes && (
              <p className="text-[#6B7280]">Тэмдэглэл: {order.customer.notes}</p>
            )}
          </div>
        </section>
      </div>

      {/* Line Items Table */}
      <section className="pop-card mt-6 rounded-3xl bg-white p-5 sm:p-6">
        <h2 className="font-display text-base font-extrabold text-[#111827]">ЗАХИАЛСАН БАРААНУУД</h2>
        <div className="mt-4 divide-y-2 divide-[#111827]/15">
          {order.items.map((item) => (
            <div
              key={`${item.productId}-${item.selectedOption || ""}`}
              className="flex items-center justify-between gap-4 py-3 text-sm"
            >
              <div className="min-w-0">
                <p className="font-extrabold text-[#111827]">{item.name}</p>
                <p className="text-xs font-semibold text-[#6B7280]">
                  {formatMnt(item.unitPrice)} × {item.quantity}
                  {item.selectedOption ? ` (${item.selectedOption})` : ""}
                </p>
              </div>
              <span className="shrink-0 font-display font-extrabold text-[#111827]">
                {formatMnt(item.lineTotal)}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 space-y-1.5 border-t-2 border-[#111827] pt-4 text-sm">
          <div className="flex justify-between font-semibold text-[#4B5563]">
            <span>Барааны дүн</span>
            <span>{formatMnt(order.subtotalMnt)}</span>
          </div>
          <div className="flex justify-between font-semibold text-[#4B5563]">
            <span>Хүргэлт ({order.deliveryProvider})</span>
            <span>{formatMnt(order.deliveryFeeMnt)}</span>
          </div>
          <div className="flex justify-between pt-2 font-display text-lg font-extrabold text-[#111827]">
            <span>Нийт дүн</span>
            <span>{formatMnt(order.totalMnt)}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
