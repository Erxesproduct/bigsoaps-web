import type { Metadata, Viewport } from "next";
import { Manrope, Rubik } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { QuickViewModal } from "@/components/QuickViewModal";
import { ToastBanner } from "@/components/ToastBanner";
import { StoreProvider } from "@/lib/store-context";
import "./globals.css";

const rubik = Rubik({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-rubik",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FF5E3A",
};

export const metadata: Metadata = {
  title: {
    default: "San Francisco Soap Company Mongolia | Big Bars · Bold Scents",
    template: "%s | San Francisco Soap Co. Mongolia",
  },
  description:
    "Америкийн San Francisco Soap Company-ийн өнгөлөг, тансаг үнэрт том саван, Man Bar, Goat Milk саван, биеийн тос, үнэртэн ба бэлгийн багцууд.",
  openGraph: {
    title: "San Francisco Soap Company Mongolia",
    description: "Big Bars. Bold Scents. Pure California Joy. 24–48 цагийн BOOKLO хүргэлт.",
    type: "website",
    locale: "mn_MN",
    siteName: "San Francisco Soap Company Mongolia",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn" className={`${rubik.variable} ${manrope.variable}`}>
      <body className="min-h-[100dvh] flex flex-col bg-[#FFFDF7] text-[#111827] antialiased">
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
          <CartDrawer />
          <QuickViewModal />
          <ToastBanner />
        </StoreProvider>
      </body>
    </html>
  );
}
