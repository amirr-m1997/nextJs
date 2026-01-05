"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = {
  id: string;
  title: string;
  slug: string;
  price: number;
  image: string;
  qty: number;
  size?: string;
  color?: string;
};

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  totalQty: number;
  totalPrice: number;
};

const CartContext = createContext<CartState | null>(null);

const LS_KEY = "roz_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // load from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  // save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  const toggle = () => setIsOpen((v) => !v);

  const add: CartState["add"] = (item, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex(
  (x) =>
    x.id === item.id &&
    (x.size ?? "") === (item.size ?? "") &&
    (x.color ?? "") === (item.color ?? "")
);

      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty };
        return copy;
      }
      return [...prev, { ...item, qty }];
    });
    setIsOpen(true); // ✅ وقتی add می‌زنیم، drawer باز بشه
  };

  const remove = (id: string) => setItems((prev) => prev.filter((x) => x.id !== id));

  const setQty = (id: string, qty: number) =>
    setItems((prev) =>
      prev.map((x) => (x.id === id ? { ...x, qty: Math.max(1, qty) } : x))
    );

  const clear = () => setItems([]);

  const totalQty = useMemo(() => items.reduce((a, b) => a + b.qty, 0), [items]);
  const totalPrice = useMemo(
    () => items.reduce((a, b) => a + b.qty * b.price, 0),
    [items]
  );

  const value: CartState = {
    items,
    isOpen,
    open,
    close,
    toggle,
    add,
    remove,
    setQty,
    clear,
    totalQty,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
