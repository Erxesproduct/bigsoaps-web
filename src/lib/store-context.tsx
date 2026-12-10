"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getEffectivePrice, getProductById } from "@/lib/catalog";
import type { CartItem, CustomerProfile, ProductRecord, StoredOrder } from "@/lib/types";

const CART_KEY = "bigsoaps_cart_v1";
const WISHLIST_KEY = "bigsoaps_wishlist_v1";
const ORDERS_KEY = "bigsoaps_orders_v1";
const ACCOUNT_KEY = "bigsoaps_account_v1";

export interface AccountState {
  signedIn: boolean;
  profile: CustomerProfile;
}

const DEFAULT_ACCOUNT: AccountState = {
  signedIn: false,
  profile: {
    fullName: "",
    phone: "",
    email: "",
    city: "Улаанбаатар",
    district: "Сүхбаатар дүүрэг",
    addressLine: "",
    notes: "",
  },
};

interface StoreContextValue {
  hydrated: boolean;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  wishlist: number[];
  orders: StoredOrder[];
  account: AccountState;
  cartDrawerOpen: boolean;
  quickViewProduct: ProductRecord | null;
  toastMessage: string | null;
  setCartDrawerOpen: (open: boolean) => void;
  setQuickViewProduct: (product: ProductRecord | null) => void;
  addToCart: (productId: number, quantity?: number, selectedOption?: string, openDrawer?: boolean) => void;
  addMultipleToCart: (productIds: number[]) => void;
  updateCartQuantity: (productId: number, quantity: number, selectedOption?: string) => void;
  removeFromCart: (productId: number, selectedOption?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
  saveOrder: (order: StoredOrder) => void;
  getOrderByNumber: (orderNumber: string) => StoredOrder | undefined;
  saveAccount: (next: AccountState) => void;
  signOutAccount: () => void;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [account, setAccount] = useState<AccountState>(DEFAULT_ACCOUNT);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setCart(safeRead<CartItem[]>(CART_KEY, []));
      setWishlist(safeRead<number[]>(WISHLIST_KEY, []));
      setOrders(safeRead<StoredOrder[]>(ORDERS_KEY, []));
      setAccount(safeRead<AccountState>(ACCOUNT_KEY, DEFAULT_ACCOUNT));
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
      window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
      window.localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
    } catch {
      // ignore
    }
  }, [cart, wishlist, orders, account, hydrated]);

  const showToast = useCallback((msg: string) => setToastMessage(msg), []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const addToCart = useCallback(
    (productId: number, quantity = 1, selectedOption?: string, openDrawer = true) => {
      const product = getProductById(productId);
      if (!product) return;
      const safeQty = Math.max(1, Math.min(20, Math.round(quantity)));
      setCart((prev) => {
        const existing = prev.find(
          (i) => i.productId === productId && i.selectedOption === selectedOption
        );
        if (existing) {
          return prev.map((i) =>
            i.productId === productId && i.selectedOption === selectedOption
              ? { ...i, quantity: Math.min(20, i.quantity + safeQty) }
              : i
          );
        }
        return [...prev, { productId, quantity: safeQty, selectedOption }];
      });
      if (openDrawer) setCartDrawerOpen(true);
      showToast(`${product.name} сагсанд нэмэгдлээ! 🫧`);
    },
    [showToast]
  );

  const addMultipleToCart = useCallback(
    (productIds: number[]) => {
      setCart((prev) => {
        const next = [...prev];
        for (const id of productIds) {
          if (!getProductById(id)) continue;
          const idx = next.findIndex((x) => x.productId === id);
          if (idx >= 0) next[idx] = { ...next[idx], quantity: Math.min(20, next[idx].quantity + 1) };
          else next.push({ productId: id, quantity: 1 });
        }
        return next;
      });
      setCartDrawerOpen(true);
      showToast("Таны угсарсан California Soap Box сагсанд орлоо! 🎁");
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    (productId: number, quantity: number, selectedOption?: string) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter((i) => !(i.productId === productId && i.selectedOption === selectedOption))
        );
        return;
      }
      setCart((prev) =>
        prev.map((i) =>
          i.productId === productId && i.selectedOption === selectedOption
            ? { ...i, quantity: Math.min(20, Math.round(quantity)) }
            : i
        )
      );
    },
    []
  );

  const removeFromCart = useCallback((productId: number, selectedOption?: string) => {
    setCart((prev) =>
      prev.filter((i) => !(i.productId === productId && i.selectedOption === selectedOption))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: number) => {
      const product = getProductById(productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (product) {
          showToast(
            exists
              ? `${product.name} хасагдлаа.`
              : `${product.name} хүслийн жагсаалтад хадгалагдлаа! 💖`
          );
        }
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((id: number) => wishlist.includes(id), [wishlist]);

  const saveOrder = useCallback((order: StoredOrder) => {
    setOrders((prev) => [order, ...prev.filter((o) => o.orderNumber !== order.orderNumber)]);
  }, []);

  const getOrderByNumber = useCallback(
    (num: string) => orders.find((o) => o.orderNumber.toLowerCase() === num.trim().toLowerCase()),
    [orders]
  );

  const saveAccount = useCallback(
    (next: AccountState) => {
      setAccount(next);
      showToast("Мэдээлэл хадгалагдлаа.");
    },
    [showToast]
  );

  const signOutAccount = useCallback(() => {
    setAccount((prev) => ({ ...prev, signedIn: false }));
    showToast("Системээс гарлаа.");
  }, [showToast]);

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () =>
      cart.reduce((s, i) => {
        const p = getProductById(i.productId);
        return p ? s + getEffectivePrice(p) * i.quantity : s;
      }, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      hydrated,
      cart,
      cartCount,
      cartSubtotal,
      wishlist,
      orders,
      account,
      cartDrawerOpen,
      quickViewProduct,
      toastMessage,
      setCartDrawerOpen,
      setQuickViewProduct,
      addToCart,
      addMultipleToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      saveOrder,
      getOrderByNumber,
      saveAccount,
      signOutAccount,
      showToast,
    }),
    [
      hydrated,
      cart,
      cartCount,
      cartSubtotal,
      wishlist,
      orders,
      account,
      cartDrawerOpen,
      quickViewProduct,
      toastMessage,
      addToCart,
      addMultipleToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      saveOrder,
      getOrderByNumber,
      saveAccount,
      signOutAccount,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
