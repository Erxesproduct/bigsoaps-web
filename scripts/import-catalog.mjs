import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sanitize from "sanitize-html";

const API = "https://api.zochil.io/v3/storefront";
const DOMAIN = "bigsoaps.mn";
const SHOP_ID = 42564;

const clean = (v) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim() : "");
const toNum = (v) => {
  if (v === null || v === undefined || String(v).trim() === "") return null;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

function parseArr(v) {
  if (Array.isArray(v)) return v;
  try {
    const parsed = JSON.parse(v || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function stripHtmlPreserveLines(v) {
  return sanitize(
    String(v || "").replace(/<\/(?:p|li|div|h[1-6]|tr)>|<br\s*\/?>/gi, "\n"),
    { allowedTags: [], allowedAttributes: {} }
  )
    .replaceAll("&amp;", "&")
    .replaceAll("&nbsp;", " ")
    .replaceAll("&#8220;", "“")
    .replaceAll("&#8221;", "”")
    .replaceAll("&#8211;", "–")
    .replaceAll("&#39;", "'")
    .replaceAll("&quot;", '"')
    .replace(/[ \t]+/g, " ")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function safeCdn(v) {
  if (typeof v !== "string") return null;
  try {
    const u = new URL(v.trim());
    return u.origin === "https://cdn.zochil.shop" ? u.href : null;
  } catch {
    return null;
  }
}

async function fetchWithRetry(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(25000) });
      if (!res.ok) throw new Error(`${res.status} for ${url}`);
      return res;
    } catch (err) {
      if (i === retries - 1) throw err;
      await new Promise((r) => setTimeout(r, 400 * (i + 1)));
    }
  }
}

async function fetchJson(url) {
  return (await fetchWithRetry(url)).json();
}

async function fetchNextData(pagePath) {
  const html = await (await fetchWithRetry(`https://${DOMAIN}${pagePath}`)).text();
  const match = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  return match ? JSON.parse(match[1]) : null;
}

function slugify(name, id) {
  const ascii = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return ascii ? `${ascii}-${id}` : `soap-${id}`;
}

function mapCategory(cat) {
  return {
    id: Number(cat.id),
    name: clean(cat.name),
    parentId: cat.parent_id ? Number(cat.parent_id) : null,
    image: safeCdn(cat.image || cat.icon) || null,
    isFeatured: Boolean(cat.is_featured),
    children: Array.isArray(cat.children) ? cat.children.map(mapCategory) : [],
  };
}

function detectScentFamily(name, desc) {
  const text = `${name} ${desc}`.toLowerCase();
  if (/brazilian\s*sun|vanilla\s*salt/.test(text)) return "brazilian-sun";
  if (/sweet\s*musk|magnolia/.test(text)) return "sweet-musk";
  if (/waterlily|seagrass/.test(text)) return "waterlily";
  if (/goat\s*milk|ямааны|mango|papaya|jabara/.test(text)) return "goat-milk";
  if (/jasmine|jasmin|sandalwood|tassel/.test(text)) return "jasmine-sandalwood";
  if (/man\s*bar|midnight\s*amber|spiced\s*tobacco|malt\s*espresso|bourbon|cedar|эрэгтэй/.test(text)) {
    return "man-bar";
  }
  return "california-classic";
}

function detectAudience(name, rootCatIds) {
  const low = name.toLowerCase();
  if (rootCatIds.includes(336509) || /man\s*bar|эрэгтэй/.test(low)) return "men";
  if (rootCatIds.includes(336511) || /bitch\s*bar|эмэгтэй|magnolia|waterlily|brazilian/.test(low)) {
    return "women";
  }
  return "unisex";
}

async function downloadLocalAsset(url, destPath) {
  try {
    const res = await fetchWithRetry(url, 2);
    await writeFile(destPath, Buffer.from(await res.arrayBuffer()));
    return true;
  } catch {
    return false;
  }
}

async function main() {
  console.log("Importing official San Francisco Soap Company Mongolia (bigsoaps.mn) catalog...");
  await mkdir("src/data", { recursive: true });
  await mkdir("public/images", { recursive: true });

  const homeNd = await fetchNextData("/");
  const rawShop = homeNd?.props?.pageProps?.shop || {};
  const categories = (homeNd?.props?.pageProps?.categories || []).map(mapCategory);
  const bestsellerIds = (homeNd?.props?.pageProps?.bestsellerIds || []).map((id) => Number(id));
  const rawBanners = homeNd?.props?.initialReduxState?.core?.banners || [];

  const parentById = new Map();
  const nameById = new Map();
  for (const root of categories) {
    parentById.set(root.id, root.id);
    nameById.set(root.id, root.name);
    for (const child of root.children || []) {
      parentById.set(child.id, root.id);
      nameById.set(child.id, child.name);
    }
  }

  let localLogo = safeCdn(rawShop.logo) || "/images/bigsoaps-logo.jpg";
  if (safeCdn(rawShop.logo)) {
    const ok = await downloadLocalAsset(rawShop.logo, path.join("public", "images", "bigsoaps-logo.jpg"));
    if (ok) localLogo = "/images/bigsoaps-logo.jpg";
  }

  const first = await fetchJson(`${API}/products/by-shop/${SHOP_ID}?page=1&limit=100`);
  const listings = (first.data || []).filter(
    (row) => row.status === "enabled" && Number(row.shop_id) === SHOP_ID
  );
  console.log(`Found ${listings.length} enabled products. Fetching details...`);

  const details = [];
  for (const row of listings) {
    try {
      const res = await fetchJson(`${API}/products/by-shop-and-id/${SHOP_ID}/${row.id}`);
      details.push(res?.data || row);
    } catch {
      details.push(row);
    }
  }

  const newestIds = new Set(
    [...details]
      .sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime())
      .slice(0, 8)
      .map((p) => Number(p.id))
  );

  const products = details.map((record) => {
    const rawImages = [
      ...parseArr(record.images).map((img) => safeCdn(img?.url ?? img)),
      safeCdn(record.image),
    ].filter(Boolean);
    const images = [...new Set(rawImages)];

    const id = Number(record.id);
    const name = clean(record.name);
    const fullDescription = stripHtmlPreserveLines(record.description);
    const shortDescription = stripHtmlPreserveLines(record.short_description);

    const price = toNum(record.price) ?? 0;
    const rawSale = toNum(record.sale_price);
    const salePrice = rawSale !== null && rawSale > 0 && rawSale < price ? rawSale : null;
    const discountPercent =
      salePrice !== null && price > 0 ? Math.round(((price - salePrice) / price) * 100) : null;

    const categoryId = Number(record.category_id) || 0;
    const categoryIds = [
      ...new Set(
        [categoryId, ...parseArr(record.category_ids)]
          .map(Number)
          .filter((n) => Number.isInteger(n) && n > 0)
      ),
    ];
    const rootCategoryIds = [
      ...new Set(categoryIds.map((cid) => parentById.get(cid)).filter(Boolean)),
    ];
    const primaryRootCategoryId = rootCategoryIds[0] || parentById.get(categoryId) || 0;
    const categoryName =
      nameById.get(categoryId) || nameById.get(primaryRootCategoryId) || "Бие арчилгаа";

    const scentFamily = detectScentFamily(name, `${shortDescription} ${fullDescription}`);
    const audience = detectAudience(name, rootCategoryIds);
    const isGiftSet =
      rootCategoryIds.includes(336515) || /багц|set|gift/i.test(name);
    const bestsellerRank = bestsellerIds.indexOf(id);

    const options = parseArr(record.all_options)
      .map((opt) => ({
        name: clean(opt?.name || opt?.title || "Сонголт"),
        values: Array.isArray(opt?.values)
          ? opt.values
              .map((v) => clean(typeof v === "string" ? v : v?.name || v?.value || ""))
              .filter(Boolean)
          : [],
      }))
      .filter((o) => o.values.length > 0);

    return {
      id,
      slug: slugify(name, id),
      name,
      sku: clean(record.sku) || `SF-${id}`,
      categoryId,
      categoryIds,
      rootCategoryId: primaryRootCategoryId,
      rootCategoryIds,
      categoryName,
      scentFamily,
      audience,
      price,
      salePrice,
      discountPercent,
      currency: "MNT",
      images,
      shortDescription:
        shortDescription ||
        fullDescription.split("\n")[0]?.slice(0, 180) ||
        `San Francisco Soap Company — ${name}`,
      description: fullDescription || shortDescription,
      options,
      isFeatured: Boolean(record.featured),
      isBestseller: bestsellerRank !== -1,
      bestsellerRank: bestsellerRank === -1 ? null : bestsellerRank + 1,
      isNewArrival: newestIds.has(id),
      isOnSale: salePrice !== null,
      isGiftSet,
      createdAt: clean(record.created_at),
      updatedAt: clean(record.updated_at),
    };
  });

  products.sort((a, b) => {
    if (a.bestsellerRank && b.bestsellerRank) return a.bestsellerRank - b.bestsellerRank;
    if (a.bestsellerRank) return -1;
    if (b.bestsellerRank) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const banners = rawBanners
    .map((b) => ({
      id: Number(b.id),
      title: clean(b.title),
      image: safeCdn(b.image),
    }))
    .filter((b) => Boolean(b.image));

  const catalog = {
    importedAt: new Date().toISOString(),
    sourceDomain: DOMAIN,
    sourceShopId: SHOP_ID,
    shop: {
      name: clean(rawShop.name) || "San Francisco Soap Company Mongolia",
      shortName: "SAN FRANCISCO SOAP CO.",
      taglineMn: "Америкийн Калифорнийн тансаг үнэрт том саван ба бие арчилгаа",
      sloganEn: "BIG BARS. BOLD SCENTS. PURE CALIFORNIA JOY.",
      logo: localLogo,
      remoteLogo: safeCdn(rawShop.logo),
      phone: clean(rawShop.phone) || "80045577",
      email: clean(rawShop.email) || "info@bigsoaps.mn",
      facebookUrl: "https://www.facebook.com/bigsoaps",
      instagramUrl: "https://www.instagram.com/sanfranciscosoap_mongolia",
      deliveryPolicy:
        stripHtmlPreserveLines(rawShop.delivery_rule) ||
        "Баталгаажсан захиалгыг 24-48 цагийн дотор хаягийн дагуу хүргэнэ.",
      paymentPolicy:
        stripHtmlPreserveLines(rawShop.payment_rule) ||
        "Та сонгосон бүтээгдэхүүний төлбөрийг урьдчилан бүрэн төлснөөр захиалга баталгаажиж хүргэлт хийгдэнэ.",
      deliveryProvider: "BOOKLO",
      deliveryFeeMnt: 6000,
      estimatedDeliveryHours: "24–48 цаг",
      hasQpayReference: Boolean(rawShop.has_qpay),
    },
    categories,
    banners,
    bestsellerIds,
    products,
  };

  await writeFile("src/data/catalog.json", JSON.stringify(catalog, null, 2), "utf8");
  console.log(
    `Imported ${products.length} products, ${categories.length} root categories, ${banners.length} banners into src/data/catalog.json`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
