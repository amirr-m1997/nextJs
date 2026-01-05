import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ marginTop: 30, borderTop: "1px solid rgb(var(--border))" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "22px 16px" }}>
        <div className="roz-footer">
          {/* About */}
          <div>
            <div style={{ fontWeight: 900, fontSize: 18 }}>roz | رز 🌹</div>
            <p style={{ marginTop: 8, color: "rgb(var(--muted))", lineHeight: 1.9 }}>
              فروشگاه آنلاین رز؛ تمرکز روی کیفیت، ارسال سریع و تجربه خرید ساده.
              این نسخه فعلاً UI است و بعداً به بک‌اند Django وصل می‌شود.
            </p>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
              <a className="roz-chip" href="#">اینستاگرام</a>
              <a className="roz-chip" href="#">تلگرام</a>
              <a className="roz-chip" href="#">واتساپ</a>
            </div>
          </div>

          {/* Links */}
          <div>
            <div style={{ fontWeight: 900, marginBottom: 10 }}>لینک‌های مهم</div>
            <div style={{ display: "grid", gap: 8 }}>
              <Link className="roz-link" href="/category/suits">کت و شلوار</Link>
              <Link className="roz-link" href="/category/shoes">کفش و کتونی</Link>
              <Link className="roz-link" href="/category/shirts">پیراهن</Link>
              <Link className="roz-link" href="/checkout">ثبت سفارش</Link>
            </div>
          </div>

          {/* Help */}
          <div>
            <div style={{ fontWeight: 900, marginBottom: 10 }}>راهنما</div>
            <div style={{ display: "grid", gap: 8 }}>
              <a className="roz-link" href="#">سوالات متداول</a>
              <a className="roz-link" href="#">راهنمای سایز</a>
              <a className="roz-link" href="#">شرایط مرجوعی</a>
              <a className="roz-link" href="#">تماس با ما</a>
            </div>
          </div>

          {/* Newsletter / Trust */}
          <div>
            <div style={{ fontWeight: 900, marginBottom: 10 }}>خبرنامه</div>
            <div style={{ color: "rgb(var(--muted))", fontSize: 13, lineHeight: 1.8 }}>
              برای دریافت تخفیف‌ها و محصولات جدید ایمیل‌ت رو وارد کن:
            </div>

            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <input
                placeholder="ایمیل شما"
                style={{
                  flex: 1,
                  padding: "10px 12px",
                  borderRadius: 12,
                  border: "1px solid rgb(var(--border))",
                  background: "transparent",
                  fontFamily: "var(--font-vazir)",
                }}
              />
              <button
                style={{
                  padding: "10px 12px",
                  borderRadius: 12,
                  border: "1px solid rgba(0,0,0,0)",
                  background: "rgb(var(--primary))",
                  color: "white",
                  fontWeight: 900,
                  cursor: "pointer",
                  fontFamily: "var(--font-vazir)",
                  whiteSpace: "nowrap",
                }}
              >
                عضویت
              </button>
            </div>

            <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
              <span className="roz-badge">نماد اعتماد (نمونه)</span>
              <span className="roz-badge">پرداخت امن</span>
              <span className="roz-badge">ارسال سریع</span>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 18,
            paddingTop: 12,
            borderTop: "1px solid rgb(var(--border))",
            display: "flex",
            justifyContent: "space-between",
            gap: 10,
            flexWrap: "wrap",
            color: "rgb(var(--muted))",
            fontSize: 12,
          }}
        >
          <div>© {new Date().getFullYear()} رز (roz) — همه حقوق محفوظ است.</div>
          <div>ساخته شده با ❤️</div>
        </div>
      </div>
    </footer>
  );
}
