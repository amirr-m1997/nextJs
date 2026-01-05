import ProductCard from "./ProductCard";
import { Product } from "../../lib/mock"; // اگر type جداست، مسیر رو اصلاح کن

export default function RelatedProducts({
  items,
}: {
  items: Product[];
}) {
  if (items.length === 0) return null;

  return (
    <section style={{ marginTop: 40 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 12,
        }}
      >
        <h2 style={{ fontSize: 18, fontWeight: 900, margin: 0 }}>
          محصولات مرتبط
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          gap: 12,
          overflowX: "auto",
          paddingBottom: 6,
        }}
      >
        {items.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}
