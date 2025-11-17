import { PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard from "./ProductCard";

export default function ProductList({ onBuyNow }) {
  const { addToCart } = useCart();

  return (
    <section>
      <h2 style={{ marginBottom: "1rem" }}>Productos</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1rem",
        }}
      >
        {PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
            onBuyNow={onBuyNow}
          />
        ))}
      </div>
    </section>
  );
}
