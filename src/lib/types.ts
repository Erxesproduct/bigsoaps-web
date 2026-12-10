export type ScentFamilyKey =
  | "brazilian-sun"
  | "sweet-musk"
  | "waterlily"
  | "goat-milk"
  | "man-bar"
  | "jasmine-sandalwood"
  | "california-classic";

export interface CategoryNode {
  id: number;
  name: string;
  parentId: number | null;
  image: string | null;
  isFeatured: boolean;
  children: CategoryNode[];
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface ProductRecord {
  id: number;
  slug: string;
  name: string;
  sku: string;
  categoryId: number;
  categoryIds: number[];
  rootCategoryId: number;
  rootCategoryIds: number[];
  categoryName: string;
  scentFamily: ScentFamilyKey;
  audience: "men" | "women" | "unisex";
  price: number;
  salePrice: number | null;
  discountPercent: number | null;
  currency: "MNT";
  images: string[];
  shortDescription: string;
  description: string;
  options: ProductOption[];
  isFeatured: boolean;
  isBestseller: boolean;
  bestsellerRank: number | null;
  isNewArrival: boolean;
  isOnSale: boolean;
  isGiftSet: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CatalogData {
  importedAt: string;
  sourceDomain: string;
  sourceShopId: number;
  shop: {
    name: string;
    shortName: string;
    taglineMn: string;
    sloganEn: string;
    logo: string;
    remoteLogo: string | null;
    phone: string;
    email: string;
    facebookUrl: string;
    instagramUrl: string;
    deliveryPolicy: string;
    paymentPolicy: string;
    deliveryProvider: string;
    deliveryFeeMnt: number;
    estimatedDeliveryHours: string;
    hasQpayReference: boolean;
  };
  categories: CategoryNode[];
  banners: Array<{ id: number; title: string; image: string }>;
  bestsellerIds: number[];
  products: ProductRecord[];
}

export interface CartItem {
  productId: number;
  quantity: number;
  selectedOption?: string;
}

export type OrderStatusCode =
  | "pending_payment"
  | "payment_verified"
  | "preparing"
  | "handed_to_booklo"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type DeliveryZoneCode = "ub_booklo" | "countryside_cargo";
export type EbarimtType = "individual" | "organization";
export type PaymentMethodCode = "qpay" | "bank_transfer";

export interface CustomerProfile {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  addressLine: string;
  notes?: string;
}

export interface QPayInvoicePreview {
  invoiceId: string;
  mode: "live" | "architecture_preview";
  merchantInvoiceCode: string;
  amountMnt: number;
  qrText: string;
  qrImageUrl?: string | null;
  deepLinks: Array<{ name: string; description: string; link: string }>;
  status: "pending" | "paid" | "expired";
  createdAt: string;
}

export interface EbarimtReceiptPreview {
  receiptId: string;
  mode: "live" | "architecture_preview";
  type: EbarimtType;
  companyRegister?: string;
  companyName?: string;
  ddtd: string;
  lotteryNumber: string | null;
  qrData: string;
  totalAmountMnt: number;
  vatAmountMnt: number;
  issuedAt: string;
  status: "issued" | "pending_posapi_config";
}

export interface StoredOrder {
  orderNumber: string;
  createdAt: string;
  updatedAt: string;
  status: OrderStatusCode;
  statusHistory: Array<{ status: OrderStatusCode; timestamp: string; note: string }>;
  items: Array<{
    productId: number;
    name: string;
    scentFamily: ScentFamilyKey;
    image: string | null;
    selectedOption?: string;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
  }>;
  subtotalMnt: number;
  deliveryZone: DeliveryZoneCode;
  deliveryFeeMnt: number;
  totalMnt: number;
  paymentMethod: PaymentMethodCode;
  paymentStatus: "unpaid" | "paid";
  qpayInvoice?: QPayInvoicePreview;
  ebarimt: EbarimtReceiptPreview;
  customer: CustomerProfile;
  deliveryProvider: string;
  estimatedDelivery: string;
}
