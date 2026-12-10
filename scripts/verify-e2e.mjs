import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = 3197;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const catalogPath = path.join(process.cwd(), "src", "data", "catalog.json");
const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));

async function waitForServer(timeoutMs = 30000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for Next.js server on ${BASE_URL}`);
}

async function run() {
  const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    stdio: ["ignore", "pipe", "pipe"],
    shell: false,
    env: { ...process.env, NODE_ENV: "production" },
  });

  let stderrBuf = "";
  server.stderr.on("data", (chunk) => {
    stderrBuf += chunk.toString();
  });

  try {
    await waitForServer();
    console.log(`[e2e] Next.js production server ready at ${BASE_URL}`);

    // 1. Verify all storefront pages return 200
    const sampleSlug = catalog.products[0].slug;
    const routes = [
      "/",
      "/shop",
      "/scents",
      "/gifts",
      "/delivery",
      "/about",
      "/wishlist",
      "/cart",
      "/checkout",
      "/orders",
      "/account",
      `/products/${sampleSlug}`,
    ];

    for (const route of routes) {
      const res = await fetch(`${BASE_URL}${route}`);
      assert.equal(res.status, 200, `Expected HTTP 200 for ${route}, got ${res.status}`);
      const html = await res.text();
      assert.ok(html.length > 500, `Unexpectedly short HTML on ${route}`);
    }
    console.log(`[e2e] Verified ${routes.length} storefront pages (HTTP 200)`);

    // 2. Verify QPay & eBarimt status endpoints
    const qpayStatus = await fetch(`${BASE_URL}/api/payments/qpay`).then((r) => r.json());
    assert.equal(qpayStatus.provider, "QPay v2");
    assert.equal(qpayStatus.erxesAdminPath, "Settings → Payments → QPay");

    const ebarimtStatus = await fetch(`${BASE_URL}/api/ebarimt`).then((r) => r.json());
    assert.equal(ebarimtStatus.provider, "eBarimt PosAPI 3.0");
    assert.equal(ebarimtStatus.erxesAdminPath, "Settings → Integrations → eBarimt (PosAPI)");
    console.log("[e2e] Verified QPay & eBarimt API status endpoints");

    // 3. Place Individual (B2C) test order with QPay + BOOKLO UB delivery
    // Product 983477 (salePrice 66,000) + Product 916186 (49,900) + BOOKLO 6,000 = 121,900
    const b2cRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [
          { productId: 983477, quantity: 1 },
          { productId: 916186, quantity: 1 },
        ],
        deliveryZone: "ub_booklo",
        paymentMethod: "qpay",
        ebarimtType: "individual",
        customer: {
          fullName: "Тест Хэрэглэгч",
          phone: "88001122",
          email: "test@bigsoaps.mn",
          city: "Улаанбаатар",
          district: "Сүхбаатар дүүрэг",
          addressLine: "1-р хороо, Олимпийн гудамж 10-20",
        },
      }),
    });
    assert.equal(b2cRes.status, 201, `Expected 201 for B2C order, got ${b2cRes.status}`);
    const b2cData = await b2cRes.json();
    assert.equal(b2cData.ok, true);
    assert.equal(b2cData.order.subtotalMnt, 115900);
    assert.equal(b2cData.order.deliveryFeeMnt, 6000);
    assert.equal(b2cData.order.totalMnt, 121900);
    assert.equal(b2cData.order.deliveryProvider, "BOOKLO");
    assert.ok(b2cData.order.qpayInvoice.deepLinks.length >= 6);
    assert.equal(b2cData.order.ebarimt.type, "individual");

    // Lookup order via GET API and Receipt page
    const lookupRes = await fetch(
      `${BASE_URL}/api/orders?orderNumber=${encodeURIComponent(b2cData.order.orderNumber)}`
    );
    assert.equal(lookupRes.status, 200);
    const receiptRes = await fetch(
      `${BASE_URL}/orders/${encodeURIComponent(b2cData.order.orderNumber)}`
    );
    assert.equal(receiptRes.status, 200);
    console.log(
      `[e2e] Verified B2C order ${b2cData.order.orderNumber}: subtotal=115,900 + BOOKLO 6,000 = 121,900 MNT`
    );

    // 4. Place Organization (B2B) test order with 7-digit register
    // Product 916155 (39,900 x 2 = 79,800) + countryside 6,000 = 85,800
    const b2bRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 916155, quantity: 2 }],
        deliveryZone: "countryside_cargo",
        paymentMethod: "bank_transfer",
        ebarimtType: "organization",
        companyRegister: "5123456",
        companyName: "Калифорни Саван ХХК",
        customer: {
          fullName: "Б.Бат-Эрдэнэ",
          phone: "99112233",
          email: "b2b@bigsoaps.mn",
          city: "Орон нутаг",
          district: "Дархан-Уул",
          addressLine: "Дархан шуудангийн цэг",
        },
      }),
    });
    assert.equal(b2bRes.status, 201);
    const b2bData = await b2bRes.json();
    assert.equal(b2bData.order.totalMnt, 85800);
    assert.equal(b2bData.order.ebarimt.type, "organization");
    assert.equal(b2bData.order.ebarimt.companyRegister, "5123456");
    console.log(
      `[e2e] Verified B2B order ${b2bData.order.orderNumber}: 85,800 MNT (companyRegister=5123456)`
    );

    // 5. Reject invalid B2B company register
    const invalidB2b = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 916155, quantity: 1 }],
        deliveryZone: "ub_booklo",
        paymentMethod: "qpay",
        ebarimtType: "organization",
        companyRegister: "12345",
        customer: {
          fullName: "Тест",
          phone: "88001122",
          email: "",
          city: "Улаанбаатар",
          district: "Сүхбаатар дүүрэг",
          addressLine: "Тест хаяг",
        },
      }),
    });
    assert.equal(invalidB2b.status, 400, "Expected 400 for invalid 5-digit company register");
    console.log("[e2e] Verified invalid 5-digit B2B company register rejected (HTTP 400)");
    console.log("[e2e] ALL CHECKS PASSED!");
  } catch (err) {
    if (stderrBuf) console.error("[e2e] Server stderr:\n", stderrBuf);
    throw err;
  } finally {
    server.kill("SIGTERM");
  }
}

run().catch((err) => {
  console.error("[e2e] FAILED:", err);
  process.exit(1);
});
