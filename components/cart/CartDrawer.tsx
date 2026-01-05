"use client";

import { useCart } from "./CartProvider";
import Link from "next/link";

function toman(n: number) {
  return n.toLocaleString("fa-IR") + " تومان";
}

export default function CartDrawer() {
  const { isOpen, close, items, remove, setQty, totalPrice, totalQty, clear } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={close}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.45)",
          zIndex: 999,
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100vh",
          width: "88vw",
          maxWidth: 420,
          background: "rgb(var(--card))",
          borderLeft: "1px solid rgb(var(--border))",
          zIndex: 1000,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: 14,
            borderBottom: "1px solid rgb(var(--border))",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div style={{ fontWeight: 900 }}>
            سبد خرید <span style={{ color: "rgb(var(--muted))", fontWeight: 700 }}>({totalQty})</span>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {items.length > 0 && (
              <button
                onClick={clear}
                style={{
                  border: "1px solid rgb(var(--border))",
                  background: "transparent",
                  borderRadius: 12,
                  padding: "8px 10px",
                  cursor: "pointer",
                  fontFamily: "var(--font-vazir)",
                  color: "rgb(var(--muted))",
                }}
              >
                خالی کردن
              </button>
            )}
            <button
              onClick={close}
              style={{
                border: "1px solid rgb(var(--border))",
                background: "transparent",
                borderRadius: 12,
                padding: "8px 10px",
                cursor: "pointer",
                fontFamily: "var(--font-vazir)",
              }}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: 14, overflow: "auto", flex: 1 }}>
          {items.length === 0 ? (
            <div style={{ color: "rgb(var(--muted))", textAlign: "center", marginTop: 30 }}>
              سبد خرید خالی است 🙂
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {items.map((it) => (
                <div
                  key={it.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "72px 1fr",
                    gap: 10,
                    border: "1px solid rgb(var(--border))",
                    borderRadius: 16,
                    overflow: "hidden",
                    background: "rgba(255,255,255,0.03)",
                  }}
                >
                  <img src={it.image} alt={it.title} style={{ width: 72, height: 72, objectFit: "cover" }} />

                  <div style={{ padding: 10 }}>
                    <div style={{ fontWeight: 900, fontSize: 13, lineHeight: 1.6 }}>
                      {it.title}
                    </div>

                    <div style={{ marginTop: 6, display: "flex", gap: 6, flexWrap: "wrap" }}>
  {it.size && (
    <span
      style={{
        fontSize: 12,
        color: "rgb(var(--muted))",
        border: "1px solid rgb(var(--border))",
        borderRadius: 999,
        padding: "4px 8px",
      }}
    >
      سایز: {it.size}
    </span>
  )}
  {it.color && (
    <span
      style={{
        fontSize: 12,
        color: "rgb(var(--muted))",
        border: "1px solid rgb(var(--border))",
        borderRadius: 999,
        padding: "4px 8px",
      }}
    >
      رنگ: {it.color}
    </span>
  )}
</div>


                    <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontWeight: 900 }}>{toman(it.price)}</div>

                      <button
                        onClick={() => remove(it.id)}
                        style={{
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                          color: "rgb(var(--muted))",
                          fontFamily: "var(--font-vazir)",
                        }}
                      >
                        حذف
                      </button>
                    </div>

                    {/* Qty */}
                    <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8 }}>
                      <button
                        onClick={() => setQty(it.id, it.qty + 1)}
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 12,
                          border: "1px solid rgb(var(--border))",
                          background: "transparent",
                          cursor: "pointer",
                          fontFamily: "var(--font-vazir)",
                        }}
                      >
                        +
                      </button>

                      <div
                        style={{
                          minWidth: 36,
                          textAlign: "center",
                          fontWeight: 900,
                        }}
                      >
                        {it.qty}
                      </div>

                      <button
                        onClick={() => setQty(it.id, it.qty - 1)}
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 12,
                          border: "1px solid rgb(var(--border))",
                          background: "transparent",
                          cursor: "pointer",
                          fontFamily: "var(--font-vazir)",
                        }}
                      >
                        −
                      </button>

                      <div style={{ marginRight: "auto", fontSize: 12, color: "rgb(var(--muted))" }}>
                        جمع: {toman(it.qty * it.price)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
          <Link href="/checkout" style={{ textDecoration: "none" }}>
  <button
    disabled={items.length === 0}
    style={{
      width: "100%",
      padding: "14px 16px",
      borderRadius: 14,
      border: "1px solid rgba(0,0,0,0)",
      background: items.length === 0
        ? "rgba(148,163,184,0.4)"
        : "rgb(var(--primary))",
      color: "white",
      fontWeight: 900,
      cursor: items.length === 0 ? "not-allowed" : "pointer",
      fontFamily: "var(--font-vazir)",
    }}
  >
    ادامه خرید
  </button>
</Link>

        {/*<div style={{ padding: 14, borderTop: "1px solid rgb(var(--border))" }}>*/}
        {/*  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>*/}
        {/*    <div style={{ color: "rgb(var(--muted))" }}>جمع کل</div>*/}
        {/*    <div style={{ fontWeight: 900 }}>{toman(totalPrice)}</div>*/}
        {/*  </div>*/}

        {/*  <button*/}
        {/*    disabled={items.length === 0}*/}
        {/*    style={{*/}
        {/*      width: "100%",*/}
        {/*      padding: "14px 16px",*/}
        {/*      borderRadius: 14,*/}
        {/*      border: "1px solid rgba(0,0,0,0)",*/}
        {/*      background: items.length === 0 ? "rgba(148,163,184,0.4)" : "rgb(var(--primary))",*/}
        {/*      color: "white",*/}
        {/*      fontWeight: 900,*/}
        {/*      cursor: items.length === 0 ? "not-allowed" : "pointer",*/}
        {/*      fontFamily: "var(--font-vazir)",*/}
        {/*    }}*/}
        {/*  >*/}
        {/*    ادامه خرید*/}
        {/*  </button>*/}
        {/*</div>*/}
      </div>
    </>
  );
}
