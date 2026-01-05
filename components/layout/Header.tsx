"use client";

import { useState } from "react";
// import MegaMenu from "./MegaMenu";
import ThemeToggle from "./ThemeToggle";
import TopCategoryLinks from "./TopCategoryLinks";
import { useCart } from "../cart/CartProvider";

export default function Header() {
  // const [megaOpen, setMegaOpen] = useState(false);
  // const [megaActiveIdx, setMegaActiveIdx] = useState(0);

  const { toggle, totalQty } = useCart();

  return (
    <header
      style={{
    position: "relative",
        top: 0,
      overflow: "visible", // ✅ حیاتی
        zIndex: 1000,
        background: "rgb(var(--card))",
        borderBottom: "1px solid rgb(var(--border))",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "12px 16px" }}>
        {/* ===== Row 1: Logo + Actions ===== */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          {/* Logo */}
          <div style={{ fontWeight: 900, fontSize: 20, whiteSpace: "nowrap" }}>
            roz{" "}
            <span
              style={{
                fontWeight: 400,
                fontSize: 13,
                color: "rgb(var(--muted))",
              }}
            >
              رز 🌹
            </span>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button
              style={{
                padding: "10px 12px",
                borderRadius: 12,
                border: "1px solid rgb(var(--border))",
                background: "transparent",
                cursor: "pointer",
                fontFamily: "var(--font-vazir)",
              }}
            >
              ورود
            </button>

            <button
  title="سبد خرید"
  onClick={toggle}
  style={{
    position: "relative",
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgb(var(--border))",
    background: "transparent",
    cursor: "pointer",
    fontFamily: "var(--font-vazir)",
  }}
>
  🛒
  {totalQty > 0 && (
    <span
      style={{
        position: "absolute",
        top: -6,
        right: -6,
        background: "rgb(var(--primary))",
        color: "white",
        borderRadius: 999,
        fontSize: 11,
        fontWeight: 900,
        padding: "2px 6px",
        lineHeight: "16px",
      }}
    >
      {totalQty}
    </span>
  )}
</button>


            <ThemeToggle />
          </div>
        </div>

        {/* ===== Row 2: Search ===== */}
        <div style={{ marginTop: 10 }}>
          <input
            placeholder="جستجو در محصولات..."
            style={{
              width: "100%",
              padding: "12px 14px",
              borderRadius: 14,
              border: "1px solid rgb(var(--border))",
              background: "transparent",
              outline: "none",
              fontFamily: "var(--font-vazir)",
            }}
          />
        </div>

        {/* ===== Row 3: Category Menu (زیر جستجو) ===== */}
{/*        <div onMouseLeave={() => setMegaOpen(false)}>*/}
{/*  <div style={{ marginTop: 8, display: "flex", justifyContent: "flex-start" }}>*/}
{/*    <MegaMenu*/}
{/*      open={megaOpen}*/}
{/*      setOpen={setMegaOpen}*/}
{/*      activeIdx={megaActiveIdx}*/}
{/*      setActiveIdx={setMegaActiveIdx}*/}
{/*    />*/}
{/*  </div>*/}

  <TopCategoryLinks/>
{/*</div>*/}


      </div>
    </header>
  );
}
