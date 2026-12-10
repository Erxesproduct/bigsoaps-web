import { NextResponse } from "next/server";
import { getEffectivePrice, getProductById } from "@/lib/catalog";
import { issueEbarimtReceipt, validateCompanyRegister } from "@/lib/ebarimt";
import { generateOrderNumber, getDeliveryZone } from "@/lib/order-config";
import { createQPayInvoice } from "@/lib/qpay";
import type {
  CustomerProfile,
  DeliveryZoneCode,
  EbarimtType,
  PaymentMethodCode,
  StoredOrder,
} from "@/lib/types";

interface CreateOrderPayload {
  items: Array<{ productId: number; quantity: number; selectedOption?: string }>;
  deliveryZone: DeliveryZoneCode;
  paymentMethod: PaymentMethodCode;
  ebarimtType: EbarimtType;
  companyRegister?: string;
  companyName?: string;
  customer: CustomerProfile;
}

const ORDER_STORE = new Map<string, StoredOrder>();

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const orderNumber = searchParams.get("orderNumber")?.trim();

  if (orderNumber) {
    const found = ORDER_STORE.get(orderNumber.toUpperCase());
    if (!found) {
      return NextResponse.json({ ok: false, error: "Захиалга олдсонгүй." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, order: found });
  }

  return NextResponse.json({
    ok: true,
    count: ORDER_STORE.size,
    orders: Array.from(ORDER_STORE.values()).slice(0, 20),
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<CreateOrderPayload>;

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Захиалгын сагс хоосон байна." },
        { status: 400 }
      );
    }

    const customer = body.customer;
    if (!customer?.fullName?.trim() || !customer?.phone?.trim() || !customer?.addressLine?.trim()) {
      return NextResponse.json(
        { ok: false, error: "Хүлээн авагчийн нэр, утасны дугаар болон хаягаа бүрэн оруулна уу." },
        { status: 400 }
      );
    }

    const ebarimtType: EbarimtType =
      body.ebarimtType === "organization" ? "organization" : "individual";
    if (ebarimtType === "organization" && !validateCompanyRegister(body.companyRegister || "")) {
      return NextResponse.json(
        { ok: false, error: "Байгууллагын регистрийн дугаар 7 оронтой тоо байх ёстой." },
        { status: 400 }
      );
    }

    const resolvedItems: StoredOrder["items"] = [];
    const ebarimtItems: Array<{ name: string; sku: string; quantity: number; unitPrice: number }> =
      [];

    for (const item of body.items) {
      const product = getProductById(Number(item.productId));
      if (!product) {
        return NextResponse.json(
          { ok: false, error: `Бүтээгдэхүүн олдсонгүй (#${item.productId}).` },
          { status: 400 }
        );
      }
      const quantity = Math.max(1, Math.min(20, Math.round(Number(item.quantity) || 1)));
      const unitPrice = getEffectivePrice(product);
      resolvedItems.push({
        productId: product.id,
        name: product.name,
        scentFamily: product.scentFamily,
        image: product.images[0] || null,
        selectedOption: item.selectedOption,
        unitPrice,
        quantity,
        lineTotal: unitPrice * quantity,
      });
      ebarimtItems.push({
        name: product.name,
        sku: product.sku,
        quantity,
        unitPrice,
      });
    }

    const subtotalMnt = resolvedItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const zoneCode: DeliveryZoneCode =
      body.deliveryZone === "countryside_cargo" ? "countryside_cargo" : "ub_booklo";
    const zone = getDeliveryZone(zoneCode);
    const deliveryFeeMnt = zone.feeMnt;
    const totalMnt = subtotalMnt + deliveryFeeMnt;

    const paymentMethod: PaymentMethodCode =
      body.paymentMethod === "bank_transfer" ? "bank_transfer" : "qpay";

    const orderNumber = generateOrderNumber();
    const now = new Date().toISOString();

    const qpayInvoice =
      paymentMethod === "qpay"
        ? await createQPayInvoice({
            orderNumber,
            amountMnt: totalMnt,
            description: `San Francisco Soap Mongolia захиалга ${orderNumber}`,
            customerPhone: customer.phone.trim(),
          })
        : undefined;

    const ebarimt = await issueEbarimtReceipt({
      orderNumber,
      type: ebarimtType,
      companyRegister: body.companyRegister?.trim(),
      companyName: body.companyName?.trim(),
      totalAmountMnt: totalMnt,
      items: ebarimtItems,
    });

    const order: StoredOrder = {
      orderNumber,
      createdAt: now,
      updatedAt: now,
      status: "pending_payment",
      statusHistory: [
        {
          status: "pending_payment",
          timestamp: now,
          note:
            paymentMethod === "qpay"
              ? "Захиалга үүсэж QPay нэхэмжлэх бэлтгэгдлээ."
              : "Захиалга үүсэж дансны шилжүүлэг хүлээгдэж байна.",
        },
      ],
      items: resolvedItems,
      subtotalMnt,
      deliveryZone: zone.code,
      deliveryFeeMnt,
      totalMnt,
      paymentMethod,
      paymentStatus: "unpaid",
      qpayInvoice,
      ebarimt,
      customer: {
        fullName: customer.fullName.trim(),
        phone: customer.phone.trim(),
        email: customer.email?.trim() || "",
        city: customer.city?.trim() || "Улаанбаатар",
        district: customer.district?.trim() || zone.districts[0],
        addressLine: customer.addressLine.trim(),
        notes: customer.notes?.trim() || "",
      },
      deliveryProvider: zone.provider,
      estimatedDelivery: zone.estimatedTimeMn,
    };

    ORDER_STORE.set(orderNumber.toUpperCase(), order);
    return NextResponse.json({ ok: true, order }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Захиалга үүсгэхэд алдаа гарлаа.",
      },
      { status: 500 }
    );
  }
}
