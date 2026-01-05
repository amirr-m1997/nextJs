import Header from "../../components/layout/Header";
import OrderSummary from "../../components/checkout/OrderSummary";
import CheckoutForm from "../../components/checkout/CheckoutForm";

export default function CheckoutPage() {
  return (
    <>
      <Header />

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
        <h1 style={{ fontSize: 22, fontWeight: 900, marginBottom: 16 }}>
          ثبت سفارش
        </h1>

        <div className="roz-checkout">
          <CheckoutForm />
          <OrderSummary />
        </div>

        <button
          style={{
            marginTop: 20,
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
          ثبت سفارش
        </button>
      </main>

      <div style={{ height: 40 }} />
    </>
  );
}
