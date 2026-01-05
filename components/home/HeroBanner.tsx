import Button from "../../components/ui/Button";

export default function HeroBanner() {
  return (
    <section style={{ padding: "16px" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          borderRadius: 18,
          border: "1px solid rgb(var(--border))",
          background: "rgb(var(--card))",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
          }}
        >
          {/* محتوا */}
          <div
            style={{
              padding: 18,
              background:
                "linear-gradient(135deg, rgba(34,197,94,0.14), rgba(0,0,0,0))",
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.6 }}>
              به مناسبت جشنواره رز 🌹
            </div>

            <div style={{ marginTop: 6, color: "rgb(var(--muted))" }}>
              تا <span style={{ fontWeight: 900 }}>۳۰٪</span> تخفیف برای کت و شلوار و پیراهن
            </div>

            <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Button>مشاهده محصولات</Button>
              <button
                style={{
                  padding: "10px 14px",
                  borderRadius: 12,
                  border: "1px solid rgb(var(--border))",
                  background: "transparent",
                  cursor: "pointer",
                  fontFamily: "var(--font-vazir)",
                }}
              >
                دیدن تخفیف‌ها
              </button>
            </div>
          </div>

          {/* تصویر بنر (فعلاً جای عکس) */}
          <div
  style={{
    height: 220,
    borderTop: "1px solid rgb(var(--border))",
    backgroundImage:
      "linear-gradient(to left, rgba(0,0,0,0.55), rgba(0,0,0,0.0)), url(https://images.unsplash.com/photo-1617137968427-85924c800a22?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWVuJTIwc3VpdHxlbnwwfHwwfHx8MA%3D%3D&ixlib=rb-4.1.0&q=80&w=1600)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "flex-end",
  }}
>
  <div style={{ padding: 14, color: "white" }}>
    <div style={{ fontWeight: 900, fontSize: 18 }}>استایل رسمی رز</div>
    <div style={{ opacity: 0.9, marginTop: 4, fontSize: 13 }}>
      انتخاب‌های شیک برای مراسم و محل کار
    </div>
  </div>
</div>
        </div>
      </div>
    </section>
  );
}
