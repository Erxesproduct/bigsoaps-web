import rawCatalog from "@/data/catalog.json";
import type { CatalogData, CategoryNode, ProductRecord, ScentFamilyKey } from "@/lib/types";

export const catalog = rawCatalog as unknown as CatalogData;

export interface ScentTheme {
  key: ScentFamilyKey;
  emoji: string;
  nameEn: string;
  nameMn: string;
  notesMn: string;
  vibeMn: string;
  bgHex: string;
  softBgHex: string;
  textOnBg: string;
  accentHex: string;
}

export const SCENT_THEMES: Record<ScentFamilyKey, ScentTheme> = {
  "brazilian-sun": {
    key: "brazilian-sun",
    emoji: "☀️",
    nameEn: "Brazilian Sun + Vanilla Salt",
    nameMn: "Бразил Нар & Ваниль Давс",
    notesMn: "Нарлаг ваниль, далайн давс, дулаан халуун орны мэдрэмж",
    vibeMn: "Эрч хүчтэй, дулаан, амтлаг зуны үнэр",
    bgHex: "#FF5E3A",
    softBgHex: "#FFF1EC",
    textOnBg: "#FFFFFF",
    accentHex: "#FFB800",
  },
  waterlily: {
    key: "waterlily",
    emoji: "🌊",
    nameEn: "Waterlily + Seagrass",
    nameMn: "Усан Сараана & Далайн Өвс",
    notesMn: "Цэнгэг далайн сэвшээ, усан сараана, цэвэр усны мэдрэмж",
    vibeMn: "Сэрүүн, тунгалаг, цэнгэг далайн уур амьсгал",
    bgHex: "#00A896",
    softBgHex: "#E8FAF7",
    textOnBg: "#FFFFFF",
    accentHex: "#028090",
  },
  "sweet-musk": {
    key: "sweet-musk",
    emoji: "🌺",
    nameEn: "Sweet Musk + Magnolia",
    nameMn: "Зөөлөн Заар & Магнолиа Цэцэг",
    notesMn: "Дэлбээлсэн магнолиа, зөөлөн чихэрлэг заар, эмэгтэйлэг дулаан өнгө",
    vibeMn: "Романтик, зөөлөн, цэцэгсийн нандин үнэр",
    bgHex: "#E93E83",
    softBgHex: "#FFF0F6",
    textOnBg: "#FFFFFF",
    accentHex: "#FF85B3",
  },
  "goat-milk": {
    key: "goat-milk",
    emoji: "🥭",
    nameEn: "Goat Milk · Mango & Papaya",
    nameMn: "Ямааны Сүү · Манго & Папаяа",
    notesMn: "Цөцгийлөг ямааны сүү, боловсорсон манго, жабара жимс, папаяа",
    vibeMn: "Жимслэг, зөөлөн чийгшүүлэгч, баяр баясгалантай",
    bgHex: "#F59E0B",
    softBgHex: "#FFFBEB",
    textOnBg: "#111827",
    accentHex: "#FF5E3A",
  },
  "man-bar": {
    key: "man-bar",
    emoji: "⚡",
    nameEn: "Man Bar · Amber & Espresso",
    nameMn: "Man Bar · Хув, Кофе & Тамхи",
    notesMn: "Midnight Amber, Malt Espresso, Spiced Tobacco — хүчирхэг үнэр",
    vibeMn: "Эрэгтэйлэг, тод, удаан хадгалагдах California Man Bar",
    bgHex: "#2D3FE0",
    softBgHex: "#EEF1FF",
    textOnBg: "#FFFFFF",
    accentHex: "#FFB800",
  },
  "jasmine-sandalwood": {
    key: "jasmine-sandalwood",
    emoji: "🌿",
    nameEn: "Jasmine + Sandalwood",
    nameMn: "Мэлрэг Цэцэг & Зандан Мод",
    notesMn: "Анхилам мэлрэг цэцэг, дулаан зандан мод, ургамлын тансаг ноот",
    vibeMn: "Тайвшруулах spa, байгалийн гоёмсог үнэр",
    bgHex: "#10B981",
    softBgHex: "#ECFDF5",
    textOnBg: "#FFFFFF",
    accentHex: "#065F46",
  },
  "california-classic": {
    key: "california-classic",
    emoji: "✨",
    nameEn: "California Artisan",
    nameMn: "Калифорни Сонгодог",
    notesMn: "San Francisco Soap Company-ийн сонгодог гар аргаар тээрэмдсэн саван",
    vibeMn: "Том хэмжээтэй, удаан хэрэглэгдэх тансаг хөөсрөлт",
    bgHex: "#7C3AED",
    softBgHex: "#F5F3FF",
    textOnBg: "#FFFFFF",
    accentHex: "#FFB800",
  },
};

export const SCENT_LIST: ScentTheme[] = [
  SCENT_THEMES["brazilian-sun"],
  SCENT_THEMES.waterlily,
  SCENT_THEMES["sweet-musk"],
  SCENT_THEMES["goat-milk"],
  SCENT_THEMES["man-bar"],
  SCENT_THEMES["jasmine-sandalwood"],
];

export function getScentTheme(key: ScentFamilyKey): ScentTheme {
  return SCENT_THEMES[key] || SCENT_THEMES["california-classic"];
}

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function getEffectivePrice(product: ProductRecord): number {
  return product.salePrice !== null && product.salePrice < product.price
    ? product.salePrice
    : product.price;
}

export function getAllProducts(): ProductRecord[] {
  return catalog.products;
}

export function getProductById(id: number): ProductRecord | undefined {
  return catalog.products.find((p) => p.id === id);
}

export function getProductBySlugOrId(param: string): ProductRecord | undefined {
  const numeric = Number(param);
  if (Number.isInteger(numeric) && numeric > 0) return getProductById(numeric);
  const bySlug = catalog.products.find((p) => p.slug === param);
  if (bySlug) return bySlug;
  const trailing = Number(param.split("-").pop());
  if (Number.isInteger(trailing) && trailing > 0) return getProductById(trailing);
  return undefined;
}

export function getRootCategories(): CategoryNode[] {
  return catalog.categories;
}

export function getProductsInCategory(categoryId: number): ProductRecord[] {
  return catalog.products.filter(
    (p) =>
      p.categoryId === categoryId ||
      p.categoryIds.includes(categoryId) ||
      p.rootCategoryId === categoryId ||
      p.rootCategoryIds.includes(categoryId)
  );
}

export function getProductsByScent(scent: ScentFamilyKey): ProductRecord[] {
  return catalog.products.filter((p) => p.scentFamily === scent);
}

export function getBestsellers(limit = 8): ProductRecord[] {
  return catalog.products
    .filter((p) => p.isBestseller)
    .sort((a, b) => (a.bestsellerRank ?? 999) - (b.bestsellerRank ?? 999))
    .slice(0, limit);
}

export function getGiftSets(): ProductRecord[] {
  return catalog.products.filter((p) => p.isGiftSet);
}

export function getRelatedProducts(product: ProductRecord, limit = 4): ProductRecord[] {
  return catalog.products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aScore =
        (a.scentFamily === product.scentFamily ? 3 : 0) +
        (a.rootCategoryId === product.rootCategoryId ? 1 : 0);
      const bScore =
        (b.scentFamily === product.scentFamily ? 3 : 0) +
        (b.rootCategoryId === product.rootCategoryId ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
}
