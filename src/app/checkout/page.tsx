"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, CreditCard, Receipt, Truck } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById, getScentTheme } from "@/lib/catalog";
import { DELIVERY_ZONES, getDeliveryZone } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type {
  CustomerProfile,
  DeliveryZoneCode,
  EbarimtType,
  PaymentMethodCode,
  StoredOrder,
} from "@/lib/types";

function CheckoutForm({ initialCustomer }: { initialCustomer: CustomerProfile }) {
  const router = useRouter();
  const { cart, cartSubtotal, clearCart, saveOrder, saveAccount, account, showToast } = useStore();

  const [customer, setCustomer] = useState<CustomerProfile>(initialCustomer);
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneCode>("ub_booklo");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodCode>("qpay");
  const [ebarimtType, setEbarimtType] = useState<EbarimtType>("individual");
  const [companyRegister, setCompanyRegister] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const items = cart
    .map((ci) => {
      const product = getProductById(ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const zone = getDeliveryZone(deliveryZone);
  const totalMnt = cartSubtotal + zone.feeMnt;

  const handleZoneChange = (code: DeliveryZoneCode) => {
    setDeliveryZone(code);
    const nextZone = getDeliveryZone(code);
    setCustomer((prev) => ({
      ...prev,
      city: code === "ub_booklo" ? "Улаанбаатар" : "Орон нутаг",
      district: nextZone.districts[0],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError("Таны сагс хоосон байна.");
      return;
    }

    if (ebarimtType === "organization" && !/^\d{7}$/.test(companyRegister.trim())) {
      setError("Байгууллагын регистрийн дугаар 7 оронтой тоо байх ёстой.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          deliveryZone,
          paymentMethod,
          ebarimtType,
          companyRegister: ebarimtType === "organization" ? companyRegister.trim() : undefined,
          companyName: ebarimtType === "organization" ? companyName.trim() : undefined,
          customer,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; order?: StoredOrder; error?: string };
      if (!res.ok || !data.ok || !data.order) {
        throw new Error(data.error || "Захиалга баталгаажуулахад алдаа гарлаа.");
      }

      saveOrder(data.order);
      saveAccount({ signedIn: account.signedIn || true, profile: customer });
      clearCart();
      showToast(`Захиалга ${data.order.orderNumber} амжилттай үүслээ! 🎉`);
      router.push(`/orders/${encodeURIComponent(data.order.orderNumber)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Алдаа гарлаа.");
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="pop-card rounded-3xl bg-white p-10 text-center">
        <p className="text-4xl">🫧</p>
        <h2 className="mt-3 font-display text-lg font-extrabold text-[#111827]">
          Захиалах бүтээгдэхүүн алга байна
        </h2>
        <p className="mt-1 text-sm text-[#6B7280]">
          Эхлээд дуртай California савангаа сагсандаа нэмээрэй.
        </p>
        <Link
          href="/shop"
          className="pop-btn mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF5E3A] px-6 py-3 text-xs font-extrabold text-white"
        >
          Дэлгүүр үзэх <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Checkout Steps */}
      <div className="space-y-6 lg:col-span-7">
        {/* 1. Delivery Zone */}
        <section className="pop-card rounded-3xl bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#111827]">
            <Truck className="h-5 w-5 text-[#00A896]" /> 1. ХҮРГЭЛТИЙН БҮС СОНГОХ
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {DELIVERY_ZONES.map((z) => {
              const active = deliveryZone === z.code;
              return (
                <button
                  key={z.code}
                  type="button"
                  onClick={() => handleZoneChange(z.code)}
                  className={`rounded-2xl border-2 border-[#111827] p-4 text-left transition ${
                    active ? "bg-[#E8FAF7] ring-2 ring-[#00A896]" : "bg-white hover:bg-[#FFFDF7]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#111827]">{z.provider}</span>
                    <span className="rounded-full border border-[#111827] bg-[#FFB800] px-2.5 py-0.5 text-xs font-extrabold">
                      {formatMnt(z.feeMnt)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-extrabold text-[#111827]">{z.nameMn}</p>
                  <p className="mt-1 text-xs text-[#4B5563]">{z.estimatedTimeMn}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Customer Address */}
        <section className="pop-card rounded-3xl bg-white p-5 sm:p-6">
          <h2 className="font-display text-base font-extrabold text-[#111827]">
            2. ХҮЛЭЭН АВАГЧИЙН МЭДЭЭЛЭЛ
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-extrabold text-[#111827]">Овог нэр *</span>
              <input
                type="text"
                required
                value={customer.fullName}
                onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                placeholder="Жишээ: Б.Номин"
                className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold"
              />
            </label>
            <label className="block">
              <span className="text-xs font-extrabold text-[#111827]">Утасны дугаар *</span>
              <input
                type="tel"
                required
                value={customer.phone}
                onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                placeholder="88001122"
                className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold"
              />
            </label>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-extrabold text-[#111827]">Имэйл (заавал биш)</span>
              <input
                type="email"
                value={customer.email}
                onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                placeholder="name@example.com"
                className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold"
              />
            </label>
            <label className="block">
              <span className="text-xs font-extrabold text-[#111827]">Дүүрэг / Аймаг *</span>
              <select
                value={customer.district}
                onChange={(e) => setCustomer({ ...customer, district: e.target.value })}
                className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold"
              >
                {zone.districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-4 block">
            <span className="text-xs font-extrabold text-[#111827]">Дэлгэрэнгүй хаяг *</span>
            <textarea
              required
              rows={3}
              value={customer.addressLine}
              onChange={(e) => setCustomer({ ...customer, addressLine: e.target.value })}
              placeholder="Хороо, хотхон, байр, орц, орцны код, тоот..."
              className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold"
            />
          </label>

          <label className="mt-4 block">
            <span className="text-xs font-extrabold text-[#111827]">Нэмэлт тэмдэглэл</span>
            <input
              type="text"
              value={customer.notes || ""}
              onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
              placeholder="Жишээ: Бэлгийн уут хийж өгөөрэй / Ажлын цагаар хүргүүлнэ"
              className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold"
            />
          </label>
        </section>

        {/* 3. Payment Method */}
        <section className="pop-card rounded-3xl bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#111827]">
            <CreditCard className="h-5 w-5 text-[#2D3FE0]" /> 3. ТӨЛБӨРИЙН ХЭЛБЭР
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setPaymentMethod("qpay")}
              className={`rounded-2xl border-2 border-[#111827] p-4 text-left transition ${
                paymentMethod === "qpay" ? "bg-[#EEF1FF] ring-2 ring-[#2D3FE0]" : "bg-white"
              }`}
            >
              <p className="font-display text-sm font-extrabold text-[#111827]">QPay QR & Банкны апп</p>
              <p className="mt-1 text-xs text-[#4B5563]">
                Хаан, Голомт, ХХБ, SocialPay, М Банк шууд холбогдоно.
              </p>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod("bank_transfer")}
              className={`rounded-2xl border-2 border-[#111827] p-4 text-left transition ${
                paymentMethod === "bank_transfer"
                  ? "bg-[#FFFBEB] ring-2 ring-[#FFB800]"
                  : "bg-white"
              }`}
            >
              <p className="font-display text-sm font-extrabold text-[#111827]">Дансаар шилжүүлэх</p>
              <p className="mt-1 text-xs text-[#4B5563]">
                Захиалгын дугаараар урьдчилсан төлбөр шилжүүлж баталгаажуулна.
              </p>
            </button>
          </div>
        </section>

        {/* 4. eBarimt */}
        <section className="pop-card rounded-3xl bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#111827]">
            <Receipt className="h-5 w-5 text-[#10B981]" /> 4. И-БАРИМТ (eBarimt)
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setEbarimtType("individual")}
              className={`rounded-2xl border-2 border-[#111827] px-4 py-3 text-xs font-extrabold ${
                ebarimtType === "individual"
                  ? "bg-[#10B981] text-white"
                  : "bg-white text-[#111827]"
              }`}
            >
              👤 Хувь хүн (B2C)
            </button>
            <button
              type="button"
              onClick={() => setEbarimtType("organization")}
              className={`rounded-2xl border-2 border-[#111827] px-4 py-3 text-xs font-extrabold ${
                ebarimtType === "organization"
                  ? "bg-[#10B981] text-white"
                  : "bg-white text-[#111827]"
              }`}
            >
              🏢 Байгууллага (B2B)
            </button>
          </div>

          {ebarimtType === "organization" && (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-extrabold text-[#111827]">
                  Байгууллагын РД (7 орон) *
                </span>
                <input
                  type="text"
                  required
                  inputMode="numeric"
                  maxLength={7}
                  value={companyRegister}
                  onChange={(e) => setCompanyRegister(e.target.value.replace(/\D/g, ""))}
                  placeholder="5123456"
                  className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold"
                />
              </label>
              <label className="block">
                <span className="text-xs font-extrabold text-[#111827]">Байгууллагын нэр</span>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Жишээ: Монгол Саван ХХК"
                  className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold"
                />
              </label>
            </div>
          )}
        </section>
      </div>

      {/* Right Order Summary */}
      <aside className="lg:col-span-5">
        <div className="pop-card sticky top-24 rounded-3xl bg-[#FFFBEB] p-6">
          <h2 className="font-display text-lg font-extrabold text-[#111827]">
            ТАНЫ ЗАХИАЛГА ({items.length})
          </h2>

          <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
            {items.map(({ product, quantity, selectedOption }) => {
              const scent = getScentTheme(product.scentFamily);
              const lineTotal = getEffectivePrice(product) * quantity;
              return (
                <div
                  key={`${product.id}-${selectedOption || ""}`}
                  className="flex items-center gap-3 rounded-2xl border-2 border-[#111827] bg-white p-2.5"
                >
                  <div
                    style={{ backgroundColor: scent.softBgHex }}
                    className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#111827]"
                  >
                    {product.images[0] && (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-extrabold text-[#111827]">{product.name}</p>
                    <p className="text-[11px] font-bold text-[#6B7280]">
                      Тоо: {quantity} {selectedOption ? `· ${selectedOption}` : ""}
                    </p>
                  </div>
                  <span className="shrink-0 font-display text-xs font-extrabold text-[#111827]">
                    {formatMnt(lineTotal)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 space-y-2 border-t-2 border-[#111827] pt-4 text-sm">
            <div className="flex justify-between font-semibold text-[#374151]">
              <span>Барааны дүн</span>
              <span>{formatMnt(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between font-semibold text-[#374151]">
              <span>Хүргэлт ({zone.provider})</span>
              <span>{formatMnt(zone.feeMnt)}</span>
            </div>
            <div className="flex justify-between border-t-2 border-[#111827] pt-3 font-display text-xl font-extrabold text-[#111827]">
              <span>Нийт дүн</span>
              <span>{formatMnt(totalMnt)}</span>
            </div>
          </div>

          {error && (
            <div className="mt-4 rounded-2xl border-2 border-[#111827] bg-[#FFE4E6] px-4 py-3 text-xs font-extrabold text-[#9F1239]">
              ⚠️ {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="pop-btn mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5E3A] py-4 text-sm font-extrabold text-white disabled:opacity-60"
          >
            <CheckCircle2 className="h-4 w-4" />
            {submitting ? "Захиалга үүсгэж байна..." : `Захиалга баталгаажуулах · ${formatMnt(totalMnt)}`}
          </button>

          <p className="mt-3 text-center text-[11px] font-semibold text-[#6B7280]">
            Баталгаажсан захиалга BOOKLO хүргэлтээр 24–48 цагт хүргэгдэнэ.
          </p>
        </div>
      </aside>
    </form>
  );
}

export default function CheckoutPage() {
  const { account, hydrated } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8">
        <span className="inline-block rounded-full border-2 border-[#111827] bg-[#FF5E3A] px-3.5 py-1 text-[11px] font-extrabold uppercase text-white">
          ⚡ Шуурхай захиалга
        </span>
        <h1 className="mt-3 font-display text-2xl font-extrabold text-[#111827] sm:text-4xl">
          ЗАХИАЛГА БАТАЛГААЖУУЛАХ
        </h1>
      </div>

      {hydrated ? (
        <CheckoutForm
          key={`${account.profile.phone}-${account.profile.fullName}`}
          initialCustomer={account.profile}
        />
      ) : (
        <div className="py-16 text-center text-sm font-bold text-[#6B7280]">
          Захиалгын хуудсыг ачаалж байна...
        </div>
      )}
    </div>
  );
}
