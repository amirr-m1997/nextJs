"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";

export default function AddToCartButton({
  product,
  requireSize,
  requireColor,
}: {
  product: {
    id: string;
    title: string;
    slug: string;
    price: number;
    image: string;
    size?: string;
    color?: string;
  };
  requireSize?: boolean;
  requireColor?: boolean;
}) {
  const { add } = useCart();
  const [error, setError] = useState<string>("");

  const onAdd = () => {
    if (requireSize && !product.size) {
      setError("لطفاً سایز را انتخاب کنید.");
      return;
    }
    if (requireColor && !product.color) {
      setError("لطفاً رنگ را انتخاب کنید.");
      return;
    }
    setError("");
    add(product);
  };

  return (
    <div style={{ marginTop: 18 }}>
      {error && (
        <div
          style={{
            marginBottom: 10,
            padding: "10px 12px",
            borderRadius: 12,
            border: "1px solid rgba(239,68,68,0.35)",
            background: "rgba(239,68,68,0.08)",
            color: "rgb(var(--text))",
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          {error}
        </div>
      )}

      <button
        onClick={onAdd}
        style={{
          width: "100%",
          padding: "14px 16px",
          borderRadius: 14,
          border: "1px solid rgba(0,0,0,0)",
          background: "rgb(var(--primary))",
          color: "white",
          fontWeight: 900,
          cursor: "pointer",
          fontFamily: "var(--font-vazir)",
        }}
      >
        افزودن به سبد خرید
      </button>
    </div>
  );
}
