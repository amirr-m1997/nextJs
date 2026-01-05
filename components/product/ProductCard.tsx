"use client";

import {useCart} from "../cart/CartProvider";
import Link from "next/link";


type Product = {
    id: string;
    title: string;
    slug: string; // ✅ اضافه شد
    price: number;
    oldPrice?: number;
    offPercent?: number;
    image: string;
    rate?: number;
};

function toman(n: number) {
    return n.toLocaleString("fa-IR") + " تومان";
}

export default function ProductCard({p}: { p: Product }) {
    const {add} = useCart(); // ✅ باید داخل کامپوننت باشه

    return (
        <div
            style={{
                width: "100%",
                maxWidth: 210,
                height: 360,

                borderRadius: 16,
                border: "1px solid rgb(var(--border))",
                background: "rgb(var(--card))",
                overflow: "hidden",
                flex: "0 0 auto",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* تصویر */}
            <div style={{position: "relative", height: 170, flex: "0 0 auto"}}>
                {/* عکس لینک‌دار */}
                <Link href={`/product/${p.slug}`} style={{display: "block", height: "100%"}}>
                    <img
                        src={p.image}
                        alt={p.title}
                        style={{width: "100%", height: "100%", objectFit: "cover"}}
                    />
                </Link>

                {/* برچسب تخفیف */}
                {p.offPercent ? (
                    <div
                        style={{
                            position: "absolute",
                            top: 10,
                            right: 10,
                            background: "rgb(var(--primary))",
                            color: "white",
                            padding: "4px 8px",
                            borderRadius: 10,
                            fontSize: 12,
                            fontWeight: 900,
                            pointerEvents: "none", // 👈 مهم: کلیک رو به لینک بده
                        }}
                    >
                        {p.offPercent}٪
                    </div>
                ) : null}
            </div>

            {/* محتوا */}
            <div
                style={{
                    padding: 10,
                    display: "flex",
                    flexDirection: "column",
                    flex: "1 1 auto",
                }}
            >
                {/* عنوان */}
                <Link
                    href={`/product/${p.slug}`}
                    style={{
                        fontWeight: 800,
                        fontSize: 14,
                        lineHeight: 1.6,
                        height: 44,
                        overflow: "hidden",
                    }}
                >
                    {p.title}
                </Link>

                {/* امتیاز */}
                <div style={{marginTop: 6, height: 18, fontSize: 13}}>
                    <span style={{color: "gold"}}>{"★".repeat(p.rate ?? 0)}</span>
                    <span style={{color: "rgb(var(--muted))"}}>
            {"☆".repeat(5 - (p.rate ?? 0))}
          </span>
                </div>

                {/* قیمت */}
                <div
                    style={{
                        marginTop: 8,
                        height: 46,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        gap: 4,
                    }}
                >
                    <div style={{fontWeight: 900}}>{toman(p.price)}</div>

                    <div
                        style={{
                            color: "rgb(var(--muted))",
                            textDecoration: p.oldPrice ? "line-through" : "none",
                            fontSize: 12,
                            minHeight: 14,
                            opacity: p.oldPrice ? 1 : 0,
                        }}
                    >
                        {p.oldPrice ? toman(p.oldPrice) : "—"}
                    </div>
                </div>

                <div style={{flex: 1}}/>

                {/* دکمه */}
                <button
                    onClick={() =>
                        add({
                            id: p.id,
                            title: p.title,
                            slug: p.slug,
                            price: p.price,
                            image: p.image,
                        })
                    }
                    style={{
                        width: "100%",
                        padding: "10px 12px",
                        borderRadius: 12,
                        border: "1px solid rgb(var(--border))",
                        background: "transparent",
                        cursor: "pointer",
                        fontFamily: "var(--font-vazir)",
                    }}
                >
                    افزودن به سبد
                </button>
            </div>
        </div>
    );
}
