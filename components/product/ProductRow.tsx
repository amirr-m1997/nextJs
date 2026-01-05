"use client";

import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import ProductCard from "./ProductCard";

type Product = {
  id: string;
  title: string;
  slug: string;   // ✅ اضافه شود
  price: number;
  oldPrice?: number;
  offPercent?: number;
  image: string;
  rate?: number;
};


export default function ProductRow({
  title,
  products,
}: {
  title: string;
  products: Product[];
}) {
  return (
    <section style={{ padding: "0 16px", marginTop: 18 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
          }}
        >
          <h2 style={{ fontSize: 18, fontWeight: 900, margin: 0 }}>{title}</h2>
          <button
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              color: "rgb(var(--muted))",
              fontFamily: "var(--font-vazir)",
            }}
          >
            مشاهده همه
          </button>
        </div>

        <div style={{ marginTop: 12 }}>
        <Swiper
  modules={[Autoplay]}
  loop={products.length > 4}
  autoplay={{
    delay: 1800,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  }}
  spaceBetween={10}          // ✅ موبایل فاصله مناسب
  slidesPerView={"auto"}     // ✅ کارت‌ها بر اساس عرض خودشون
  breakpoints={{
    640: { spaceBetween: 14 },
    1024: { spaceBetween: 18 }, // ✅ دسکتاپ فاصله کمتر/قشنگ‌تر
  }}
>
  {products.map((p) => (
    <SwiperSlide
      key={p.id}
      style={{
        width: "auto",        // ✅ مهم
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div style={{ width: 210, maxWidth: "85vw" }}>
        <ProductCard p={p} />
      </div>
    </SwiperSlide>
  ))}
</Swiper>

        </div>
      </div>
    </section>
  );
}
