"use client";

import { useMemo, useState } from "react";
import Filters from "./Filters";
import ProductCard from "../product/ProductCard";

export default function CategoryClient({
  sizes,
  colors,
  list,
}: {
  sizes: string[];
  colors: string[];
  list: any[];
}) {
  const [filters, setFilters] = useState<{
    min?: number;
    max?: number;
    sizes: string[];
    colors: string[];
    sort: string;
  }>({ sizes: [], colors: [], sort: "newest" });

  const filtered = useMemo(() => {
    let out = [...list];

    if (filters.min != null) out = out.filter((p) => p.price >= filters.min!);
    if (filters.max != null) out = out.filter((p) => p.price <= filters.max!);

    if (filters.sizes.length) out = out.filter((p) => p.sizes.some((s: string) => filters.sizes.includes(s)));
    if (filters.colors.length) out = out.filter((p) => p.colors.some((c: string) => filters.colors.includes(c)));

    if (filters.sort === "cheap") out.sort((a, b) => a.price - b.price);
    if (filters.sort === "expensive") out.sort((a, b) => b.price - a.price);
    if (filters.sort === "off") out.sort((a, b) => (b.offPercent ?? 0) - (a.offPercent ?? 0));

    return out;
  }, [list, filters]);

  return (
    <div className="roz-category" style={{ marginTop: 14 }}>
      <div className="roz-sidebar">
        <Filters sizes={sizes} colors={colors} onApply={setFilters} />
      </div>

      <div className="roz-gridWrap">
        <div style={{ color: "rgb(var(--muted))", fontSize: 13, marginBottom: 8 }}>
          نتیجه: {filtered.length} محصول
        </div>

        <div className="roz-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
