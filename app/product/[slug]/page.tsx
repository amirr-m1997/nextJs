import Header from "../../../components/layout/Header";
import ProductGallery from "../../../components/product/ProductGallery";
import Options from "../../../components/product/Options";
import RelatedProducts from "../../../components/product/RelatedProducts";
import {products} from "../../../lib/mock";
import PurchaseBox from "../../../components/product/PurchaseBox";
function toman(n: number) {
    return n.toLocaleString("fa-IR") + " تومان";
}

export default async function ProductPage({
                                              params,
                                          }: {
    params: Promise<{ slug: string }>;
}) {
    const {slug} = await params;

    const product = products.find((p) => p.slug === slug);


    if (!product) {
        return (
            <>
                <Header/>
                <main style={{padding: 40, textAlign: "center"}}>محصول پیدا نشد</main>
            </>
        );
    }

    return (
        <>
            <Header/>

            <main style={{maxWidth: 1200, margin: "0 auto", padding: 16}}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr",
                        gap: 20,
                    }}
                    className="roz-product"
                >
                    {/* Gallery */}
                    <ProductGallery images={[product.image, product.image, product.image]}/>

                    {/* Info */}
                    <div>
                        <h1 style={{fontSize: 22, fontWeight: 900, marginTop: 0}}>
                            {product.title}
                        </h1>

                        {/* Rate */}
                        <div style={{marginTop: 6, color: "gold"}}>
                            {"★".repeat(product.rate ?? 0)}
                            <span style={{color: "rgb(var(--muted))"}}>
                {"☆".repeat(5 - (product.rate ?? 0))}
              </span>
                        </div>

                        {/* Price */}
                        <div style={{marginTop: 14}}>
                            <div style={{fontSize: 20, fontWeight: 900}}>
                                {toman(product.price)}
                            </div>
                            {product.oldPrice && (
                                <div
                                    style={{
                                        color: "rgb(var(--muted))",
                                        textDecoration: "line-through",
                                        fontSize: 13,
                                    }}
                                >
                                    {toman(product.oldPrice)}
                                </div>
                            )}
                        </div>

                                                {/* Options */}
                        <PurchaseBox
                            product={{
                                id: product.id,
                                title: product.title,
                                slug: product.slug,
                                price: product.price,
                                image: product.image,
                                sizes: product.sizes,
                                colors: product.colors,
                            }}
                        />

                        {/* Add to cart */}
                        <button
                            style={{
                                marginTop: 18,
                                width: "100%",
                                padding: "14px 16px",
                                borderRadius: 14,
                                border: "1px solid rgba(0,0,0,0)",
                                background: "rgb(var(--primary))",
                                color: "white",
                                fontWeight: 900,
                                cursor: "pointer",
                                fontFamily: "var(--font-vazir)",
                            }}
                        >
                            افزودن به سبد خرید
                        </button>

                        {/* Description */}
                        <div style={{marginTop: 20}}>
                            <div style={{fontWeight: 900, marginBottom: 6}}>توضیحات محصول</div>
                            <p style={{color: "rgb(var(--muted))", lineHeight: 1.9}}>
                                این محصول از بهترین متریال تولید شده و مناسب استفاده روزمره و رسمی است.
                                جزئیات دقیق‌تر، جنس پارچه، راهنمای نگهداری و اطلاعات تکمیلی در نسخه نهایی
                                از بک‌اند دریافت خواهد شد.
                            </p>
                        </div>
                    </div>
                </div>

                {/* محصولات مرتبط */}
                <RelatedProducts
                    items={products.filter(
                        (p) =>
                            p.category === product.category &&
                            p.id !== product.id
                    ).slice(0, 6)}
                />

            </main>

            <div style={{height: 30}}/>
        </>
    );
}
