import "./globals.css";
import { Vazirmatn } from "next/font/google";
import { ThemeProvider } from "../components/theme/ThemeProvider";
import { CartProvider } from "../components/cart/CartProvider";
import CartDrawer from "../components/cart/CartDrawer";


const vazir = Vazirmatn({
  subsets: ["arabic"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className={vazir.className}>
        <ThemeProvider>

        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>

        </ThemeProvider>
      </body>
    </html>
  );
}
