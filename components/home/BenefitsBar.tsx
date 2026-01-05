export default function BenefitsBar() {
  const items = [
    { icon: "🚚", title: "ارسال سریع", sub: "ارسال به سراسر کشور" },
    { icon: "💳", title: "پرداخت امن", sub: "درگاه‌های معتبر" },
    { icon: "🔄", title: "۷ روز ضمانت", sub: "مرجوعی بی‌دردسر" },
    { icon: "☎️", title: "پشتیبانی", sub: "هر روز ۹ تا ۲۱" },
  ];

  return (
    <section style={{ padding: "0 16px", marginTop: 12 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gap: 10,
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          }}
          className="roz-benefits"
        >
          {items.map((it) => (
            <div
              key={it.title}
              style={{
                border: "1px solid rgb(var(--border))",
                background: "rgb(var(--card))",
                borderRadius: 16,
                padding: 12,
                display: "flex",
                gap: 10,
                alignItems: "center",
              }}
            >
              <div style={{ fontSize: 22, width: 32, textAlign: "center" }}>
                {it.icon}
              </div>
              <div>
                <div style={{ fontWeight: 900 }}>{it.title}</div>
                <div style={{ fontSize: 12, color: "rgb(var(--muted))", marginTop: 2 }}>
                  {it.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
