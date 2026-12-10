import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Mail, Phone } from "lucide-react";
import { SCENT_LIST, catalog } from "@/lib/catalog";

export function Footer() {
  const { shop, categories } = catalog;

  return (
    <footer className="bg-[#1E1B4B] text-[#FFFDF7] border-t-4 border-[#111827] pb-20 lg:pb-0">
      {/* Rainbow Top Color Bar */}
      <div className="grid grid-cols-6 h-2.5">
        <div className="bg-[#FF5E3A]" />
        <div className="bg-[#FFB800]" />
        <div className="bg-[#10B981]" />
        <div className="bg-[#00A896]" />
        <div className="bg-[#2D3FE0]" />
        <div className="bg-[#E93E83]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-12 pb-10 sm:pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block font-display text-2xl font-extrabold text-white">
              BIG<span className="text-[#FFB800]">SOAPS</span>{" "}
              <span className="text-[#FF5E3A]">🫧</span>
            </Link>
            <p className="text-xs leading-relaxed text-white/80">
              San Francisco Soap Company Mongolia — Калифорнийн том хэмжээтэй, тансаг үнэрт гар
              аргаар тээрэмдсэн саван, Man Bar, Ямааны сүүтэй саван, биеийн тос ба бэлгийн
              багцууд.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={shop.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 bg-[#E93E83] px-4 py-2 text-xs font-bold text-white hover:bg-[#FF5E3A] transition-colors"
              >
                <Instagram className="h-3.5 w-3.5" />
                @sanfranciscosoap_mongolia
              </a>
              <a
                href={shop.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 bg-[#2D3FE0] px-4 py-2 text-xs font-bold text-white hover:bg-[#00A896] transition-colors"
              >
                <Facebook className="h-3.5 w-3.5" />
                /bigsoaps
              </a>
            </div>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase text-[#FFB800]">Ангилал</h3>
            <ul className="mt-4 space-y-2 text-xs text-white/80">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link href={`/shop?category=${cat.id}`} className="hover:text-[#FFB800]">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase text-[#00A896]">Үнэрийн ертөнц</h3>
            <ul className="mt-4 space-y-2 text-xs text-white/80">
              {SCENT_LIST.map((s) => (
                <li key={s.key}>
                  <Link href={`/shop?scent=${s.key}`} className="hover:text-[#FFB800]">
                    {s.emoji} {s.nameMn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase text-[#FF5E3A]">Холбоо барих</h3>
            <ul className="mt-4 space-y-3 text-xs text-white/85">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#FFB800]" />
                <a href={`tel:${shop.phone}`} className="font-bold hover:text-[#FFB800]">
                  {shop.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#00A896]" />
                <a href={`mailto:${shop.email}`} className="hover:text-[#FFB800]">
                  {shop.email}
                </a>
              </li>
              <li className="pt-2 space-y-1 text-white/75">
                <p>🚚 BOOKLO хүргэлт · 24–48 цаг</p>
                <p>💳 QPay &amp; eBarimt дэмжинэ</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[11px] text-white/60">
          <p>© {new Date().getFullYear()} San Francisco Soap Company Mongolia (bigsoaps.mn)</p>
          <div className="flex flex-wrap gap-2">
            <Link href="/delivery" className="hover:text-[#FFB800]">Хүргэлт</Link>
            <span>·</span>
            <Link href="/orders" className="hover:text-[#FFB800]">Захиалга шалгах</Link>
            <span>·</span>
            <Link href="/gifts" className="hover:text-[#FFB800]">Бэлгийн хайрцаг</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
