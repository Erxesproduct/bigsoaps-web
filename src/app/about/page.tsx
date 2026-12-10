import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Mail, Phone, Sparkles } from "lucide-react";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Бидний тухай | San Francisco Soap Company Mongolia",
  description:
    "San Francisco Soap Company Mongolia (bigsoaps.mn) — албан ёсны холбоо барих мэдээлэл ба түүх.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Colorful Hero */}
      <section className="border-b-4 border-[#111827] bg-[#2D3FE0] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#FFB800] px-4 py-1 text-[11px] font-extrabold uppercase text-[#111827]">
                <Sparkles className="h-3.5 w-3.5" /> Official Mongolia Store · bigsoaps.mn
              </span>
              <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
                SAN FRANCISCO SOAP COMPANY MONGOLIA ☀️🫧
              </h1>
              <p className="mt-4 text-sm font-medium text-white/95 leading-relaxed sm:text-base">
                Калифорнийн эрэг орчмын нарлаг уур амьсгал, тод өнгөлөг савлагаа, том хэмжээтэй тансаг хөөсрөлттэй савангуудыг Монголын хэрэглэгчдэд албан ёсоор хүргэж байна.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="pop-card overflow-hidden rounded-3xl bg-white">
                <img
                  src="/images/editorial/california-pop-soaps.jpg"
                  alt="San Francisco Soap Company colorful soaps"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values + Contact */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="pop-card rounded-3xl bg-[#FFF1EC] p-6">
            <p className="text-3xl">🧼</p>
            <h2 className="mt-3 font-display text-lg font-extrabold text-[#111827]">
              Том хэмжээ, удаан эдэлгээ
            </h2>
            <p className="mt-2 text-sm text-[#374151]">
              Гурван удаа тээрэмдсэн (triple-milled) нягт бүтэцтэй тул хурдан уусч дуусахгүй, анхилам үнэрээ эцсийн хэсэг хүртэл хадгалдаг.
            </p>
          </div>
          <div className="pop-card rounded-3xl bg-[#E8FAF7] p-6">
            <p className="text-3xl">⚡</p>
            <h2 className="mt-3 font-display text-lg font-extrabold text-[#111827]">
              Man Bar & Эмэгтэй цуврал
            </h2>
            <p className="mt-2 text-sm text-[#374151]">
              Эрчүүдэд зориулсан Man Bar цувралаас эхлээд Brazilian Sun, Sweet Musk, ямааны сүүтэй багцууд хүртэл бүх насныханд зориулагдсан.
            </p>
          </div>
          <div className="pop-card rounded-3xl bg-[#FFFBEB] p-6">
            <p className="text-3xl">🚚</p>
            <h2 className="mt-3 font-display text-lg font-extrabold text-[#111827]">
              BOOKLO 24–48 цагийн хүргэлт
            </h2>
            <p className="mt-2 text-sm text-[#374151]">
              Төлбөр баталгаажсанаас хойш 24–48 цагт Улаанбаатар хот даяар болон орон нутгийн унаанд найдвартай хүлээлгэн өгнө.
            </p>
          </div>
        </div>

        {/* Official Contact Card */}
        <div className="pop-card mt-10 rounded-3xl bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-[#111827]">
            АЛБАН ЁСНЫ ХОЛБОО БАРИХ
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`tel:${catalog.shop.phone}`}
              className="rounded-2xl border-2 border-[#111827] bg-[#FFFBEB] p-4 hover:bg-[#FFB800]/30"
            >
              <Phone className="h-5 w-5 text-[#FF5E3A]" />
              <p className="mt-2 text-xs font-bold text-[#6B7280]">Утас</p>
              <p className="font-display text-sm font-extrabold text-[#111827]">
                {catalog.shop.phone}
              </p>
            </a>
            <a
              href={`mailto:${catalog.shop.email}`}
              className="rounded-2xl border-2 border-[#111827] bg-[#E8FAF7] p-4 hover:bg-[#00A896]/20"
            >
              <Mail className="h-5 w-5 text-[#00A896]" />
              <p className="mt-2 text-xs font-bold text-[#6B7280]">Имэйл</p>
              <p className="font-display text-sm font-extrabold text-[#111827]">
                {catalog.shop.email}
              </p>
            </a>
            <a
              href={catalog.shop.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border-2 border-[#111827] bg-[#EEF1FF] p-4 hover:bg-[#2D3FE0]/15"
            >
              <p className="text-lg">📘</p>
              <p className="mt-1 text-xs font-bold text-[#6B7280]">Facebook</p>
              <p className="font-display text-sm font-extrabold text-[#111827]">/bigsoaps</p>
            </a>
            <a
              href={catalog.shop.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border-2 border-[#111827] bg-[#FFF0F6] p-4 hover:bg-[#E93E83]/15"
            >
              <p className="text-lg">📸</p>
              <p className="mt-1 text-xs font-bold text-[#6B7280]">Instagram</p>
              <p className="truncate font-display text-sm font-extrabold text-[#111827]">
                @sanfranciscosoap_mongolia
              </p>
            </a>
          </div>

          <div className="mt-6">
            <Link
              href="/shop"
              className="pop-btn inline-flex items-center gap-2 rounded-full bg-[#FF5E3A] px-6 py-3 text-xs font-extrabold text-white"
            >
              Дэлгүүрээр зочлох <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
