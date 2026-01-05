"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Category = {
    title: string;
    icon: string;      // ✅ آیکن
    items: string[];
  };
  

const categories: Category[] = [
  { title: "مردانه", icon: "👔", items: ["کت و شلوار", "پیراهن", "تی‌شرت", "هودی", "شلوار"] },
  { title: "زنانه", icon: "👗", items: ["مانتو", "شومیز", "شلوار", "تی‌شرت", "کفش"] },
  { title: "بچگانه", icon: "🧒", items: ["پسرانه", "دخترانه", "کفش بچگانه", "ست‌ها"] },
  { title: "اکسسوری", icon: "🧢", items: ["کمربند", "کیف", "عینک", "کلاه", "ساعت"] },
  { title: "تخفیف‌دارها", icon: "🔥", items: ["تا ۱۰٪", "تا ۲۰٪", "تا ۳۰٪", "پرفروش‌های تخفیف‌دار"] },
  { title: "راهنما و پشتیبانی", icon: "☎️", items: ["راهنمای سایز", "پیگیری سفارش", "سوالات متداول", "تماس با ما"] },
];


function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

export default function MegaMenu({
    open,
    setOpen,
    activeIdx,
    setActiveIdx,
  }: {
    open: boolean;
    setOpen: (v: boolean | ((prev: boolean) => boolean)) => void;
    activeIdx: number;
    setActiveIdx: (v: number) => void;
  }) {
    const isMobile = useIsMobile();



  const btnRef = useRef<HTMLButtonElement | null>(null);
  const popRef = useRef<HTMLDivElement | null>(null);

  // بستن با ESC
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // بستن با کلیک بیرون (دسکتاپ)
  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (!open) return;
      if (isMobile) return;
      const t = e.target as Node;
      if (btnRef.current?.contains(t)) return;
      if (popRef.current?.contains(t)) return;
      setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open, isMobile]);

  // ====== دسکتاپ: جایگذاری هوشمند ======
  const desktopStyle = useMemo(() => {
    if (!open || isMobile) return null;
    const btn = btnRef.current?.getBoundingClientRect();
    if (!btn) return null;

    const gap = 10;
    const vw = window.innerWidth;

    const panelWidth = Math.min(920, Math.floor(vw * 0.92));
    let left = Math.floor(btn.right - panelWidth);
    if (left < 12) left = 12;
    if (left + panelWidth > vw - 12) left = vw - 12 - panelWidth;

    const top = Math.floor(btn.bottom + gap);

    return {
      position: "fixed" as const,
      top,
      left,
      width: panelWidth,
      maxHeight: Math.floor(window.innerHeight * 0.72),
      overflow: "hidden",
      borderRadius: 18,
      border: "1px solid rgb(var(--border))",
      background: "rgb(var(--card))",
      boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
      zIndex: 999,
    };
  }, [open, isMobile]);

  const active = categories[Math.max(0, Math.min(activeIdx, categories.length - 1))];

  return (
    <>
      <button
        ref={btnRef}
        onClick={() => {
          setOpen((v) => !v);
          setActiveIdx(0);
        }}
        style={{
          padding: "10px 12px",
          borderRadius: 12,
          border: "1px solid rgb(var(--border))",
          background: "transparent",
          cursor: "pointer",
          fontFamily: "var(--font-vazir)",
          whiteSpace: "nowrap",
        }}
        title="دسته‌بندی کالاها"
      >
        ☰ دسته‌بندی کالاها
      </button>

      {/* ===== موبایل: Drawer ===== */}
      {open && isMobile && (
        <>
          <div
            onClick={() => setOpen(false)}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 998 }}
          />
          <div
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              height: "100vh",
              width: "86vw",
              maxWidth: 380,
              background: "rgb(var(--card))",
              borderLeft: "1px solid rgb(var(--border))",
              zIndex: 999,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                padding: "14px 14px",
                borderBottom: "1px solid rgb(var(--border))",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ fontWeight: 900 }}>دسته‌بندی‌ها</div>
              <button
                onClick={() => setOpen(false)}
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

            <div style={{ padding: 14, overflow: "auto" }}>
  {/* منوهای اصلی (رنگ متفاوت) */}
  <div
    style={{
      border: "1px solid rgb(var(--border))",
      borderRadius: 16,
      padding: 10,
      background: "linear-gradient(180deg, rgba(34,197,94,0.12), rgba(34,197,94,0.02))",
    }}
  >
    {categories.map((c, idx) => {
      const isActive = idx === activeIdx;
      return (
        <div
          key={c.title}
          onClick={() => setActiveIdx(idx)}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 12px",
            borderRadius: 14,
            cursor: "pointer",
            marginBottom: 8,
            background: isActive ? "rgba(34,197,94,0.22)" : "rgba(255,255,255,0.06)",
            border: isActive ? "1px solid rgba(34,197,94,0.45)" : "1px solid rgba(255,255,255,0.10)",
            color: isActive ? "rgb(var(--text))" : "rgb(var(--muted))",
            fontFamily: "var(--font-vazir)",
            fontWeight: isActive ? 900 : 700,
          }}
        >
          <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ width: 22, textAlign: "center" }}>{c.icon}</span>
            <span>{c.title}</span>
          </span>
          <span style={{ opacity: 0.6 }}>‹</span>
        </div>
      );
    })}
  </div>

  {/* زیرمنوهای دسته فعال */}
  <div
    style={{
      marginTop: 12,
      border: "1px solid rgb(var(--border))",
      borderRadius: 16,
      padding: 12,
      background: "rgb(var(--card))",
    }}
  >
    <div style={{ fontWeight: 900, marginBottom: 10, display: "flex", gap: 10, alignItems: "center" }}>
      <span style={{ fontSize: 18 }}>{active.icon}</span>
      <span>{active.title}</span>
    </div>

    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {active.items.map((it) => (
        <a
          key={it}
          href="#"
          style={{
            textDecoration: "none",
            color: "rgb(var(--text))",
            border: "1px solid rgb(var(--border))",
            borderRadius: 999,
            padding: "8px 10px",
            fontSize: 13,
            background: "rgba(255,255,255,0.03)",
          }}
          onClick={() => setOpen(false)}
        >
          {it}
        </a>
      ))}
    </div>
  </div>
</div>

          </div>
        </>
      )}

      {/* ===== دسکتاپ: پنل مثل تصویر (Hover) ===== */}
      {open && !isMobile && desktopStyle && (
        <>
          <div style={{ position: "fixed", inset: 0, zIndex: 998 }} />
          <div ref={popRef} style={desktopStyle}>
            {/* Header */}
            <div
              style={{

                padding: "12px 14px",
                borderBottom: "1px solid rgb(var(--border))",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ fontWeight: 900 }}>دسته‌بندی‌ها</div>
              <button
                onClick={() => setOpen(false)}
                style={{
                  border: "1px solid rgb(var(--border))",
                  background: "transparent",
                  borderRadius: 12,
                  padding: "6px 10px",
                  cursor: "pointer",
                  fontFamily: "var(--font-vazir)",
                }}
              >
                بستن ✕
              </button>
            </div>

            {/* Body: دو ستون مثل عکس */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "260px 1fr",
                height: "100%",
              }}
            >
              {/* ستون دسته‌ها */}
              <div
                style={{
                    borderLeft: "1px solid rgb(var(--border))",
                    padding: 10,
                    overflow: "auto",
                    background:
                      "linear-gradient(180deg, rgba(34,197,94,0.10), rgba(34,197,94,0.02))",
                  }}
                // style={{
                //   borderLeft: "1px solid rgb(var(--border))",
                //   padding: 10,
                //   overflow: "auto",
                // }}
              >
                {categories.map((c, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <div
  key={c.title}
  onMouseEnter={() => setActiveIdx(idx)}
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 12px",
    borderRadius: 14,
    cursor: "pointer",
    marginBottom: 8,
    fontFamily: "var(--font-vazir)",

    /* تفاوت رنگ منوی اصلی */
    background: isActive
      ? "rgba(34,197,94,0.20)"
      : "rgba(255,255,255,0.06)",

    border: isActive
      ? "1px solid rgba(34,197,94,0.45)"
      : "1px solid rgba(255,255,255,0.08)",

    color: isActive ? "rgb(var(--text))" : "rgb(var(--muted))",
    fontWeight: isActive ? 900 : 700,
  }}
>
<span style={{ display: "flex", gap: 10, alignItems: "center" }}>
  <span style={{ fontSize: 16, width: 22, textAlign: "center" }}>{c.icon}</span>
  <span>{c.title}</span>
</span>

  <span style={{ opacity: 0.6 }}>‹</span>
</div>

                  );
                })}
              </div>

              {/* پنل زیرمنو */}
              {/* پنل زیرمنو (با انیمیشن) */}
<div
  style={{
    padding: 12,
    overflow: "auto",
  }}
>
  {/* key روی بخش محتوا باعث ری‌مانت و اجرای انیمیشن می‌شود */}
  <div
    key={active.title}
    style={{
      animation: "rozFadeSlide 180ms ease-out",
    }}
  >
    <div style={{ fontWeight: 900, marginBottom: 10, display: "flex", gap: 10, alignItems: "center" }}>
      <span style={{ fontSize: 18 }}>{active.icon}</span>
      <span>{active.title}</span>
    </div>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: 10,
      }}
    >
      {active.items.map((it) => (
        <a
          key={it}
          href="#"
          style={{
            textDecoration: "none",
            color: "rgb(var(--text))",
            border: "1px solid rgb(var(--border))",
            borderRadius: 14,
            padding: "10px 10px",
            fontSize: 13,
            background: "rgba(255,255,255,0.03)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(34,197,94,0.55)")}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgb(var(--border))")}
        >
          {it}
        </a>
      ))}
    </div>

    <div style={{ marginTop: 10, fontSize: 12, color: "rgb(var(--muted))" }}>
      (بعداً دسته‌ها از Django API میاد)
    </div>
  </div>
</div>

            </div>
          </div>
        </>
      )}
    </>
  );
}
