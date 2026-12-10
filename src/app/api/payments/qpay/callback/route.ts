import { NextResponse } from "next/server";
import { getQPayRuntimeStatus } from "@/lib/qpay";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const expected = process.env.QPAY_WEBHOOK_SECRET?.trim();
  const provided = request.headers.get("x-qpay-webhook-secret") || searchParams.get("secret");
  if (expected && provided !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({
    received: true,
    orderNumber: searchParams.get("order"),
    runtime: getQPayRuntimeStatus(),
  });
}

export async function POST(request: Request) {
  const expected = process.env.QPAY_WEBHOOK_SECRET?.trim();
  const provided = request.headers.get("x-qpay-webhook-secret");
  if (expected && provided !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ received: true, runtime: getQPayRuntimeStatus() });
}
