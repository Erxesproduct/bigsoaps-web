"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LogOut, Package, Save, User } from "lucide-react";
import { DELIVERY_ZONES } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type { CustomerProfile } from "@/lib/types";

function AccountForm({
  initialProfile,
  onSave,
}: {
  initialProfile: CustomerProfile;
  onSave: (profile: CustomerProfile) => void;
}) {
  const [profile, setProfile] = useState<CustomerProfile>(initialProfile);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(profile);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-extrabold text-[#111827]">Овог нэр *</span>
          <input
            type="text"
            required
            value={profile.fullName}
            onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
            placeholder="Жишээ: Б.Номин"
            className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold"
          />
        </label>
        <label className="block">
          <span className="text-xs font-extrabold text-[#111827]">Утасны дугаар *</span>
          <input
            type="tel"
            required
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            placeholder="88001122"
            className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-extrabold text-[#111827]">Имэйл хаяг</span>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            placeholder="name@example.com"
            className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold"
          />
        </label>
        <label className="block">
          <span className="text-xs font-extrabold text-[#111827]">Дүүрэг / Аймаг</span>
          <select
            value={profile.district}
            onChange={(e) => setProfile({ ...profile, district: e.target.value })}
            className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold"
          >
            {DELIVERY_ZONES.flatMap((z) => z.districts).map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-extrabold text-[#111827]">Хүргэлтийн дэлгэрэнгүй хаяг</span>
        <textarea
          rows={3}
          value={profile.addressLine}
          onChange={(e) => setProfile({ ...profile, addressLine: e.target.value })}
          placeholder="Хороо, байр, орц, давхар, тоот..."
          className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold"
        />
      </label>

      <button
        type="submit"
        className="pop-btn inline-flex items-center gap-2 rounded-full bg-[#00A896] px-6 py-3 text-xs font-extrabold text-white"
      >
        <Save className="h-4 w-4" /> Мэдээлэл хадгалах
      </button>
    </form>
  );
}

export default function AccountPage() {
  const { account, orders, wishlist, saveAccount, signOutAccount, hydrated } = useStore();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="pop-card flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#EEF1FF] p-6 sm:p-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#2D3FE0] px-3.5 py-1 text-[11px] font-extrabold uppercase text-white">
            <User className="h-3.5 w-3.5" /> Хэрэглэгчийн булан
          </span>
          <h1 className="mt-3 font-display text-2xl font-extrabold text-[#111827] sm:text-4xl">
            {account.profile.fullName ? `Сайн уу, ${account.profile.fullName}! 👋` : "МИНИЙ БҮРТГЭЛ"}
          </h1>
        </div>
        {account.signedIn && (
          <button
            type="button"
            onClick={signOutAccount}
            className="pop-btn inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#111827]"
          >
            <LogOut className="h-4 w-4" /> Гарах
          </button>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="pop-card rounded-3xl bg-white p-6 lg:col-span-8">
          <h2 className="font-display text-lg font-extrabold text-[#111827]">
            ХҮРГЭЛТИЙН ХАЯГ & ХОЛБОО БАРИХ
          </h2>
          <p className="mt-1 text-xs text-[#6B7280]">
            Хадгалсан мэдээлэл таны дараагийн захиалга дээр автоматаар бөглөгдөнө.
          </p>
          <div className="mt-5">
            {hydrated ? (
              <AccountForm
                key={`${account.signedIn}-${account.profile.phone}-${account.profile.fullName}`}
                initialProfile={account.profile}
                onSave={(profile) => saveAccount({ signedIn: true, profile })}
              />
            ) : (
              <p className="text-sm font-semibold text-[#6B7280]">Ачаалж байна...</p>
            )}
          </div>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <Link
            href="/orders"
            className="pop-card block rounded-3xl bg-[#FFFBEB] p-5 hover:bg-[#FFB800]/25"
          >
            <Package className="h-6 w-6 text-[#FF5E3A]" />
            <p className="mt-2 font-display text-2xl font-extrabold text-[#111827]">
              {orders.length}
            </p>
            <p className="text-xs font-extrabold text-[#374151]">Нийт захиалга →</p>
          </Link>

          <Link
            href="/wishlist"
            className="pop-card block rounded-3xl bg-[#FFF0F6] p-5 hover:bg-[#E93E83]/15"
          >
            <p className="text-2xl">💖</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#111827]">
              {wishlist.length}
            </p>
            <p className="text-xs font-extrabold text-[#374151]">Хүслийн жагсаалт →</p>
          </Link>
        </aside>
      </div>
    </div>
  );
}
