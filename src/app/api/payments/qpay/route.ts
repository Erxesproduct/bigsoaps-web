import { NextResponse } from "next/server";
import { createQPayInvoice, getQPayRuntimeStatus } from "@/lib/qpay";

export async function GET() {
  return NextResponse.json({ provider: "QPay v2", ...getQPayRuntimeStatus() });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      orderNumber?: string;
      amountMnt?: number;
      description?: string;
      customerPhone?: string;
    };
    const orderNumber = String(body.orderNumber || "").trim();
    const amountMnt = Number(body.amountMnt);
    if (!orderNumber || !Number.isFinite(amountMnt) || amountMnt <= 0) {
      return NextResponse.json({ error: "Мэдээлэл буруу байна." }, { status: 400 });
    }
    const invoice = await createQPayInvoice({
      orderNumber,
      amountMnt,
      description: body.description || `San Francisco Soap #${orderNumber}`,
      customerPhone: String(body.customerPhone || "").trim(),
    });
    return NextResponse.json({ ok: true, runtime: getQPayRuntimeStatus(), invoice });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "QPay алдаа" },
      { status: 500 }
    );
  }
}
