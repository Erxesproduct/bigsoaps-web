import type { DeliveryZoneCode, OrderStatusCode } from "@/lib/types";

export interface DeliveryZoneConfig {
  code: DeliveryZoneCode;
  nameMn: string;
  provider: string;
  feeMnt: number;
  estimatedTimeMn: string;
  coverageMn: string;
  districts: string[];
}

/**
 * Verified against bigsoaps.mn:
 * - Delivery partner: BOOKLO
 * - Confirmed orders delivered within 24–48 hours
 * - Full prepayment confirms delivery
 */
export const DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    code: "ub_booklo",
    nameMn: "Улаанбаатар хот (BOOKLO хүргэлт)",
    provider: "BOOKLO",
    feeMnt: 6000,
    estimatedTimeMn: "Баталгаажсанаас хойш 24–48 цагт",
    coverageMn: "Улаанбаатар хотын бүх дүүрэгт BOOKLO хүргэлтээр хаягийн дагуу хүргэнэ.",
    districts: [
      "Сүхбаатар дүүрэг",
      "Чингэлтэй дүүрэг",
      "Баянзүрх дүүрэг",
      "Хан-Уул дүүрэг",
      "Баянгол дүүрэг",
      "Сонгинохайрхан дүүрэг",
      "Налайх дүүрэг",
    ],
  },
  {
    code: "countryside_cargo",
    nameMn: "Орон нутгийн унаанд хүргэж өгөх",
    provider: "BOOKLO + Орон нутгийн унаа",
    feeMnt: 6000,
    estimatedTimeMn: "Баталгаажсанаас хойш 24–48 цагт унаанд тавьж өгнө",
    coverageMn: "Орон нутгийн унаа, шуудангийн цэгт хүлээлгэн өгнө.",
    districts: [
      "Дархан-Уул",
      "Орхон (Эрдэнэт)",
      "Өмнөговь",
      "Дорнод",
      "Хөвсгөл",
      "Бусад аймаг",
    ],
  },
];

export interface OrderStatusMeta {
  code: OrderStatusCode;
  stepIndex: number;
  labelMn: string;
  descriptionMn: string;
}

export const ORDER_STATUS_FLOW: OrderStatusMeta[] = [
  {
    code: "pending_payment",
    stepIndex: 1,
    labelMn: "Төлбөр хүлээгдэж буй",
    descriptionMn: "Урьдчилсан төлбөр бүрэн төлөгдөхийг хүлээж байна.",
  },
  {
    code: "payment_verified",
    stepIndex: 2,
    labelMn: "Төлбөр баталгаажсан",
    descriptionMn: "Төлбөр амжилттай баталгаажлаа.",
  },
  {
    code: "preparing",
    stepIndex: 3,
    labelMn: "Савлагаа бэлтгэж буй",
    descriptionMn: "Таны саван ба бие арчилгааны багцыг нягт савлаж байна.",
  },
  {
    code: "handed_to_booklo",
    stepIndex: 4,
    labelMn: "BOOKLO-д хүлээлгэн өгсөн",
    descriptionMn: "BOOKLO хүргэлтийн системд бүртгэгдэж хүлээлгэн өглөө.",
  },
  {
    code: "out_for_delivery",
    stepIndex: 5,
    labelMn: "Хүргэлтэд гарсан",
    descriptionMn: "24–48 цагийн дотор таны хаягаар хүргэнэ.",
  },
  {
    code: "delivered",
    stepIndex: 6,
    labelMn: "Хүргэгдсэн",
    descriptionMn: "Захиалга хэрэглэгчид амжилттай хүрлээ.",
  },
  {
    code: "cancelled",
    stepIndex: 0,
    labelMn: "Цуцлагдсан",
    descriptionMn: "Захиалга цуцлагдсан.",
  },
];

export function getDeliveryZone(code: DeliveryZoneCode): DeliveryZoneConfig {
  return DELIVERY_ZONES.find((z) => z.code === code) ?? DELIVERY_ZONES[0];
}

export function getOrderStatusMeta(code: OrderStatusCode): OrderStatusMeta {
  return ORDER_STATUS_FLOW.find((s) => s.code === code) ?? ORDER_STATUS_FLOW[0];
}

export function generateOrderNumber(): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  return `SF-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
}
