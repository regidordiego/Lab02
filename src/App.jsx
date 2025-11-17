import { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider, useCart } from "./context/CartContext";

import Header from "./components/Header";
import Banner from "./components/Banner";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import AuthForm from "./components/AuthForm";
import Footer from "./components/Footer";

function AppLayout() {
  const [view, setView] = useState("products"); // 'products' | 'cart'
  const { addToCart } = useCart();

  const handleLogoClick = () => setView("products");
  const handleCartIconClick = () => setView("cart");

  const handleBuyNow = (product) => {
    addToCart(product);
    setView("cart");
  };

  return (
    <div className="app-root">
      <Header
        onLogoClick={handleLogoClick}
        onCartClick={handleCartIconClick}
      />

      <Banner />

      <main className="app-main">
        {view === "products" ? (
          <ProductList onBuyNow={handleBuyNow} />
        ) : (
          <Cart />
        )}

        <section className="auth-section">
          <AuthForm />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <AppLayout />
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
