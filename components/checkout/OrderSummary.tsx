"use client";

import { useCart } from "../cart/CartProvider";

function toman(n: number) {
  return n.toLocaleString("fa-IR") + " تومان";
}

export default function OrderSummary() {
  const { items, totalPrice } = useCart();

  return (
    <div
      style={{
        border: "1px solid rgb(var(--border))",
        borderRadius: 16,
        padding: 14,
        background: "rgb(var(--card))",
      }}
    >
      <div style={{ fontWeight: 900, marginBottom: 10 }}>خلاصه سفارش</div>

      {items.length === 0 ? (
        <div style={{ color: "rgb(var(--muted))", fontSize: 13 }}>
          سبد خرید خالی است
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {items.map((it) => (
            <div
              key={it.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 13,
              }}
            >
              <div>
                {it.title} × {it.qty}
              </div>
              <div>{toman(it.qty * it.price)}</div>
            </div>
          ))}

          <div
            style={{
              borderTop: "1px dashed rgb(var(--border))",
              marginTop: 8,
              paddingTop: 8,
              display: "flex",
              justifyContent: "space-between",
              fontWeight: 900,
            }}
          >
            <div>جمع کل</div>
            <div>{toman(totalPrice)}</div>
          </div>
        </div>
      )}
    </div>
  );
}
