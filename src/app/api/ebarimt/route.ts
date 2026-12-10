import { NextResponse } from "next/server";
import { getEbarimtRuntimeStatus, issueEbarimtReceipt, validateCompanyRegister } from "@/lib/ebarimt";
import type { EbarimtType } from "@/lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const reg = searchParams.get("register");
  if (reg !== null) {
    return NextResponse.json({
      register: reg.trim(),
      validFormat: validateCompanyRegister(reg),
      runtime: getEbarimtRuntimeStatus(),
    });
  }
  return NextResponse.json({ provider: "eBarimt PosAPI 3.0", ...getEbarimtRuntimeStatus() });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      orderNumber?: string;
      type?: EbarimtType;
      companyRegister?: string;
      companyName?: string;
      totalAmountMnt?: number;
      items?: Array<{ name: string; sku: string; quantity: number; unitPrice: number }>;
    };
    const receipt = await issueEbarimtReceipt({
      orderNumber: String(body.orderNumber || "").trim(),
      type: body.type === "organization" ? "organization" : "individual",
      companyRegister: body.companyRegister,
      companyName: body.companyName,
      totalAmountMnt: Number(body.totalAmountMnt || 0),
      items: Array.isArray(body.items) ? body.items : [],
    });
    return NextResponse.json({ ok: true, runtime: getEbarimtRuntimeStatus(), receipt });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "eBarimt алдаа" },
      { status: 400 }
    );
  }
}
