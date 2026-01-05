import Link from "next/link";

export default function SpecialBanner() {
  return (
    <section style={{ padding: "0 16px", marginTop: 18 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            borderRadius: 18,
            border: "1px solid rgb(var(--border))",
            overflow: "hidden",
            background:
              "linear-gradient(135deg, rgba(34,197,94,0.18), rgba(34,197,94,0.03))",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: 14,
          }}
        >
          <div>
            <div style={{ fontWeight: 900, fontSize: 16 }}>
              🎁 تخفیف‌های ویژه رز
            </div>
            <div style={{ color: "rgb(var(--muted))", fontSize: 13, marginTop: 4 }}>
              برای مدت محدود روی بعضی محصولات تا ۳۰٪ تخفیف داریم.
            </div>
          </div>

          <Link
            href="/category/suits"
            style={{
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              borderRadius: 14,
              padding: "10px 12px",
              border: "1px solid rgba(0,0,0,0)",
              background: "rgb(var(--primary))",
              color: "white",
              fontWeight: 900,
              whiteSpace: "nowrap",
            }}
          >
            مشاهده تخفیف‌ها ←
          </Link>
        </div>
      </div>
    </section>
  );
}
