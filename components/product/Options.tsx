"use client";

type Props = {
  sizes: string[];
  colors: string[];
  value: { size?: string; color?: string };
  onValueChange: (v: { size?: string; color?: string }) => void;
};

export default function Options({ sizes, colors, value, onValueChange }: Props) {
  const { size, color } = value;

  return (
    <>
      {/* Size */}
      <div style={{ marginTop: 14 }}>
        <div style={{ fontSize: 13, color: "rgb(var(--muted))", marginBottom: 6 }}>
          انتخاب سایز
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {sizes.map((s) => {
            const active = s === size;
            return (
              <button
                key={s}
                onClick={() => onValueChange({ size: s, color })}
                style={{
                  padding: "8px 12px",
                  borderRadius: 999,
                  border: active ? "1px solid rgba(34,197,94,0.55)" : "1px solid rgb(var(--border))",
                  background: active ? "rgba(34,197,94,0.12)" : "transparent",
                  cursor: "pointer",
                  fontFamily: "var(--font-vazir)",
                }}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color */}
      <div style={{ marginTop: 14 }}>
        <div style={{ fontSize: 13, color: "rgb(var(--muted))", marginBottom: 6 }}>
          انتخاب رنگ
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {colors.map((c) => {
            const active = c === color;
            return (
              <button
                key={c}
                onClick={() => onValueChange({ size, color: c })}
                style={{
                  padding: "8px 12px",
                  borderRadius: 999,
                  border: active ? "1px solid rgba(34,197,94,0.55)" : "1px solid rgb(var(--border))",
                  background: active ? "rgba(34,197,94,0.12)" : "transparent",
                  cursor: "pointer",
                  fontFamily: "var(--font-vazir)",
                }}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
