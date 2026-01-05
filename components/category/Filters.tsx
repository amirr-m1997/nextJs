"use client";

import { useMemo, useState } from "react";

type Props = {
  sizes: string[];
  colors: string[];
  defaultMin?: number;
  defaultMax?: number;
  onApply: (v: {
    min?: number;
    max?: number;
    sizes: string[];
    colors: string[];
    sort: string;
  }) => void;
};

export default function Filters({ sizes, colors, defaultMin, defaultMax, onApply }: Props) {
  const [min, setMin] = useState<string>(defaultMin?.toString() ?? "");
  const [max, setMax] = useState<string>(defaultMax?.toString() ?? "");
  const [selSizes, setSelSizes] = useState<string[]>([]);
  const [selColors, setSelColors] = useState<string[]>([]);
  const [sort, setSort] = useState<string>("newest");

  const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]);

  const canApply = useMemo(() => true, []);

  return (
    <aside
      style={{
        border: "1px solid rgb(var(--border))",
        background: "rgb(var(--card))",
        borderRadius: 16,
        padding: 12,
      }}
    >
      <div style={{ fontWeight: 900, marginBottom: 10 }}>فیلترها</div>

      {/* Sort */}
      <div style={{ marginTop: 10 }}>
        <div style={{ fontSize: 13, color: "rgb(var(--muted))", marginBottom: 6 }}>مرتب‌سازی</div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          style={{
            width: "100%",
            padding: "10px 12px",
            borderRadius: 12,
            border: "1px solid rgb(var(--border))",
            background: "transparent",
            fontFamily: "var(--font-vazir)",
          }}
        >
          <option value="newest">جدیدترین</option>
          <option value="cheap">ارزان‌ترین</option>
          <option value="expensive">گران‌ترین</option>
          <option value="off">بیشترین تخفیف</option>
        </select>
      </div>

      {/* Price */}
      <div style={{ marginTop: 14 }}>
        <div style={{ fontSize: 13, color: "rgb(var(--muted))", marginBottom: 6 }}>بازه قیمت (تومان)</div>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            placeholder="حداقل"
            value={min}
            onChange={(e) => setMin(e.target.value)}
            style={{
              width: "50%",
              padding: "10px 12px",
              borderRadius: 12,
              border: "1px solid rgb(var(--border))",
              background: "transparent",
              fontFamily: "var(--font-vazir)",
            }}
          />
          <input
            placeholder="حداکثر"
            value={max}
            onChange={(e) => setMax(e.target.value)}
            style={{
              width: "50%",
              padding: "10px 12px",
              borderRadius: 12,
              border: "1px solid rgb(var(--border))",
              background: "transparent",
              fontFamily: "var(--font-vazir)",
            }}
          />
        </div>
      </div>

      {/* Sizes */}
      <div style={{ marginTop: 14 }}>
        <div style={{ fontSize: 13, color: "rgb(var(--muted))", marginBottom: 6 }}>سایز</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {sizes.map((s) => {
            const active = selSizes.includes(s);
            return (
              <button
                key={s}
                onClick={() => setSelSizes(toggle(selSizes, s))}
                style={{
                  padding: "8px 10px",
                  borderRadius: 999,
                  border: active ? "1px solid rgba(34,197,94,0.55)" : "1px solid rgb(var(--border))",
                  background: active ? "rgba(34,197,94,0.12)" : "transparent",
                  cursor: "pointer",
                  fontFamily: "var(--font-vazir)",
                  fontSize: 13,
                }}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Colors */}
      <div style={{ marginTop: 14 }}>
        <div style={{ fontSize: 13, color: "rgb(var(--muted))", marginBottom: 6 }}>رنگ</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {colors.map((c) => {
            const active = selColors.includes(c);
            return (
              <button
                key={c}
                onClick={() => setSelColors(toggle(selColors, c))}
                style={{
                  padding: "8px 10px",
                  borderRadius: 999,
                  border: active ? "1px solid rgba(34,197,94,0.55)" : "1px solid rgb(var(--border))",
                  background: active ? "rgba(34,197,94,0.12)" : "transparent",
                  cursor: "pointer",
                  fontFamily: "var(--font-vazir)",
                  fontSize: 13,
                }}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      <button
        disabled={!canApply}
        onClick={() =>
          onApply({
            min: min ? Number(min) : undefined,
            max: max ? Number(max) : undefined,
            sizes: selSizes,
            colors: selColors,
            sort,
          })
        }
        style={{
          width: "100%",
          marginTop: 14,
          padding: "10px 12px",
          borderRadius: 12,
          border: "1px solid rgba(0,0,0,0)",
          background: "rgb(var(--primary))",
          color: "white",
          cursor: "pointer",
          fontFamily: "var(--font-vazir)",
          fontWeight: 900,
        }}
      >
        اعمال فیلتر
      </button>
    </aside>
  );
}
