import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProductCard({ product, onAddToCart, onBuyNow }) {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (event) => {
    event.stopPropagation(); // que no active el click del card
    if (!user) return; // por seguridad, aunque ya ocultamos los botones
    if (onAddToCart) onAddToCart(product);
  };

  const handleBuyNow = (event) => {
    event.stopPropagation();
    if (!user) return;
    if (onBuyNow) onBuyNow(product);
  };

  return (
    <article
      onClick={handleCardClick}
      style={{
        borderRadius: "0.75rem",
        border: "1px solid #e5e7eb",
        background: "white",
        padding: "0.75rem",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          height: 180,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: "0.5rem",
        }}
      >
        <img
          src={product.image}
          alt={product.title}
          style={{ maxHeight: "100%", objectFit: "contain" }}
        />
      </div>

      <h3 style={{ fontSize: "1rem", margin: "0.5rem 0 0.25rem" }}>
        {product.title}
      </h3>

      <p
        style={{
          fontSize: "0.85rem",
          color: "#4b5563",
          marginBottom: "0.35rem",
        }}
      >
        {product.description}
      </p>

      <p style={{ fontSize: "0.8rem", marginBottom: "0.25rem" }}>
        Rating: {product.rating.rate} ({product.rating.count} reseñas)
      </p>

      <p
        style={{
          fontWeight: 700,
          color: "#1d4ed8",
          marginTop: "0.25rem",
          marginBottom: "0.75rem",
        }}
      >
        ${product.price.toFixed(2)}
      </p>

      {user ? (
        <>
          <button
            type="button"
            onClick={handleAddToCart}
            style={{
              marginTop: "auto",
              width: "100%",
              borderRadius: "0.25rem",
              border: "none",
              padding: "0.5rem 0.75rem",
              background: "#0066ff",
              color: "white",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Agregar al carrito
          </button>

          {onBuyNow && (
            <button
              type="button"
              onClick={handleBuyNow}
              style={{
                marginTop: "0.4rem",
                width: "100%",
                borderRadius: "0.25rem",
                border: "1px solid #0066ff",
                padding: "0.45rem 0.75rem",
                background: "white",
                color: "#0066ff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Comprar ahora
            </button>
          )}
        </>
      ) : (
        <p
          style={{
            marginTop: "auto",
            fontSize: "0.8rem",
            color: "#6b7280",
            fontStyle: "italic",
          }}
        >
          Inicia sesión para añadir productos al carrito.
        </p>
      )}
    </article>
  );
}
