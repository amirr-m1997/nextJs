"use client";

import { useEffect, useState } from "react";

const data = [
  { title: "مردانه", items: ["کت و شلوار", "پیراهن", "تی‌شرت", "هودی"] },
  { title: "زنانه", items: ["مانتو", "شومیز", "تی‌شرت", "کفش"] },
  { title: "بچگانه", items: ["پسرانه", "دخترانه", "کفش بچگانه"] },
  { title: "اکسسوری", items: ["کیف", "کمربند", "کلاه", "ساعت"] },
  { title: "تخفیف‌دارها", items: ["تا ۱۰٪", "تا ۲۰٪", "تا ۳۰٪"] },
  { title: "راهنما و پشتیبانی", items: ["راهنمای سایز", "سوالات متداول", "تماس با ما"] },
];

export default function TopCategoryLinks() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // تشخیص موبایل (پایدار)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div style={{ borderBottom: "1px solid rgb(var(--border))" }}>
      {/* موبایل: اسکرول افقی */}
        <div
    style={{
      overflowX: isMobile ? "auto" : "visible",
      overflowY: "visible",
      WebkitOverflowScrolling: "touch",
      scrollbarWidth: "none",
    }}
  >
    <nav
      style={{
        display: "flex",
        justifyContent: "center",
        gap: 18,
        padding: "6px 8px",
        position: "relative",
        overflow: "visible",
        minWidth: isMobile ? "max-content" : "unset",
        margin: "0 auto",
      }}
    >
          {data.map((cat, idx) => (
            <div
              key={cat.title}
              style={{ position: "relative", paddingBottom: 6 }}
                onMouseEnter={() => setOpenIdx(idx)}
                onMouseLeave={() => setOpenIdx(null)}

            >
              {/* منوی اصلی */}
              <div
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}

                style={{
                  padding: "10px 8px",
                  fontWeight: 900,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  userSelect: "none",
                }}
              >
                {cat.title}
              </div>

              {/* زیرمنو */}
              {openIdx === idx && (
                <div
                  style={
                    isMobile
                      ? {
                          // ✅ موبایل: زیرمنو تمام‌عرض (آکاردئونی)
                          position: "relative",
                          marginTop: 8,
                          background: "rgb(var(--card))",
                          border: "1px solid rgb(var(--border))",
                          borderRadius: 12,
                          padding: "8px 12px",
                        }
                      : {
                          // ✅ دسکتاپ: زیر همان آیتم (dropdown)
                          position: "absolute",
                          top: "100%",
                          right: 0,
                          background: "rgb(var(--card))",
                          border: "1px solid rgb(var(--border))",
                          borderRadius: 12,
                          padding: "8px 12px",
                          minWidth: 180,
                          zIndex: 9999,
                        }
                  }
                >
                  {cat.items.map((it) => (
                    <div
                      key={it}
                      style={{
                        padding: "6px 4px",
                        fontSize: 14,
                        color: "rgb(var(--muted))",
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                      }}
                      onClick={() => {
                        // فعلاً لینک نداریم؛ بعداً به category/.. وصل می‌کنیم
                        if (isMobile) setOpenIdx(null);
                      }}
                    >
                      {it}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
