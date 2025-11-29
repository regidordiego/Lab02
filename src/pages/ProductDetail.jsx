import { useParams, useNavigate } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = PRODUCTS.find((p) => p.id === Number(id));

  if (!product) return <p>Producto no encontrado</p>;

  return (
    <div style={{ display: "flex", gap: "2rem" }}>
      <img src={product.image} alt={product.title} style={{ width: 300 }} />

      <div>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <h3>${product.price.toFixed(2)}</h3>

        <button
          onClick={() => addToCart(product)}
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "0.5rem 1rem",
            borderRadius: "6px",
            cursor: "pointer",
            marginBottom: "1rem",
          }}
        >
          Añadir al carrito
        </button>

        <br />
        <button onClick={() => navigate(-1)}>Volver</button>
      </div>
    </div>
  );
}
