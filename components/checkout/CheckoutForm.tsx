"use client";

export default function CheckoutForm() {
  return (
    <div
      style={{
        border: "1px solid rgb(var(--border))",
        borderRadius: 16,
        padding: 14,
        background: "rgb(var(--card))",
      }}
    >
      <div style={{ fontWeight: 900, marginBottom: 10 }}>
        اطلاعات گیرنده
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        <input
          placeholder="نام و نام خانوادگی"
          style={inputStyle}
        />
        <input
          placeholder="شماره موبایل"
          style={inputStyle}
        />
        <input
          placeholder="آدرس کامل"
          style={inputStyle}
        />
        <input
          placeholder="کد پستی"
          style={inputStyle}
        />
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 12,
  border: "1px solid rgb(var(--border))",
  background: "transparent",
  fontFamily: "var(--font-vazir)",
};
