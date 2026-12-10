# Manual Steps — erxes 3.0 Admin Setup (San Francisco Soap Company Mongolia)

Because `erxes (3.0)` is currently **NOT SET** for this account, complete the following administrative setup in the erxes 3.0 admin panel once provisioned (zero hard-coded tokens exist in storefront code):

## [1.2] Payment Setup (QPay)
- **erxes Admin Path:** `Settings → Payments → QPay`
- **Steps:**
  1. Connect San Francisco Soap Company Mongolia's QPay v2 merchant credentials (`username`, `password`, `invoice_code`).
  2. Set callback URL to `https://<your-domain>/api/payments/qpay/callback` (or erxes `payment_api` callback).
  3. Add `QPAY_BASE_URL`, `QPAY_USERNAME`, `QPAY_PASSWORD`, `QPAY_INVOICE_CODE`, `QPAY_CALLBACK_URL`, `QPAY_WEBHOOK_SECRET`, `ERXES_API_URL`, and `ERXES_APP_TOKEN` in Vercel Environment Variables.

## [1.3] eBarimt Setup (PosAPI 3.0)
- **erxes Admin Path:** `Settings → Integrations → eBarimt (PosAPI)`
- **Steps:**
  1. Configure PosAPI 3.0 endpoint, Merchant TIN, branch number, and district code.
  2. Enable Individual (B2C) and Organization (B2B 7-digit РД) receipts and map VAT/GS1 codes for soap & body care SKUs.
  3. Set `EBARIMT_POSAPI_URL`, `EBARIMT_MERCHANT_TIN`, `EBARIMT_BRANCH_NO`, and `EBARIMT_DISTRICT_CODE` in Vercel.

## [1.4] Delivery Zones & Order Statuses (erxes Backend Sync)
- Storefront delivery rules (BOOKLO Ulaanbaatar 24–48h 6,000₮, countryside cargo 6,000₮) and 7-stage order lifecycle are implemented in [`src/lib/order-config.ts`](../src/lib/order-config.ts).
- **erxes Admin Path:** `Settings → e-Commerce → Delivery Zones & Order Statuses` — mirror these zones/statuses and link `BOOKLO_API_URL` / `BOOKLO_API_KEY` if automated BOOKLO dispatch is enabled.

## [1.5] Live Production Test Order
- Storefront cart → checkout → QPay invoice architecture → eBarimt receipt architecture → order confirmation is verified via `npm run verify:e2e`.
- After `[1.2]` and `[1.3]` are configured in erxes 3.0, place a live QPay test order and confirm PosAPI lottery/QR issuance in `Sales → Orders`.
