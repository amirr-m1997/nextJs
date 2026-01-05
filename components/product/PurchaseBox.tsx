"use client";

import { useState } from "react";
import Options from "./Options";
import AddToCartButton from "../cart/AddToCartButton";

export default function PurchaseBox({
  product,
}: {
  product: {
    id: string;
    title: string;
    slug: string;
    price: number;
    image: string;
    sizes: string[];
    colors: string[];
  };
}) {
  const [sel, setSel] = useState<{ size?: string; color?: string }>({});

  return (
    <>
      <Options
        sizes={product.sizes}
        colors={product.colors}
        value={sel}
        onValueChange={setSel}
      />

      <AddToCartButton
  requireSize={product.sizes.length > 0}
  requireColor={product.colors.length > 0}
  product={{
    id: product.id,
    title: product.title,
    slug: product.slug,
    price: product.price,
    image: product.image,
    size: sel.size,
    color: sel.color,
  }}
/>

    </>
  );
}
