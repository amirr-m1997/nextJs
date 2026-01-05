"use client";

import { useState } from "react";

export default function ProductGallery({ images }: { images: string[] }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div
        style={{
          borderRadius: 18,
          overflow: "hidden",
          border: "1px solid rgb(var(--border))",
        }}
      >
        <img
          src={images[active]}
          alt=""
          style={{ width: "100%", height: 420, objectFit: "cover" }}
        />
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              borderRadius: 12,
              border:
                i === active
                  ? "2px solid rgb(var(--primary))"
                  : "1px solid rgb(var(--border))",
              padding: 2,
              cursor: "pointer",
              background: "transparent",
            }}
          >
            <img
              src={img}
              alt=""
              style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 8 }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
