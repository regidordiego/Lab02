export default function ProductCard({ product, onAddToCart, onBuyNow }) {
  return (
    <article
      style={{
        borderRadius: "0.75rem",
        border: "1px solid #e5e7eb",
        background: "white",
        padding: "0.75rem",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ height: 180, display: "flex", justifyContent: "center" }}>
        <img
          src={product.image}
          alt={product.title}
          style={{ maxHeight: "100%", objectFit: "contain" }}
        />
      </div>

      <h3 style={{ fontSize: "1rem", margin: "0.75rem 0 0.25rem" }}>
        {product.title}
      </h3>

      <p
        style={{
          fontSize: "0.85rem",
          color: "#4b5563",
          marginBottom: "0.25rem",
        }}
      >
        {product.description}
      </p>

      <p style={{ fontSize: "0.8rem", marginBottom: "0.25rem" }}>
        Rating: {product.rating.rate} ({product.rating.count} reviews)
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

      <button
        onClick={() => onAddToCart(product)}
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

      {/* Si quieres “Comprar ahora” como en tu versión anterior: */}
      {onBuyNow && (
        <button
          onClick={() => onBuyNow(product)}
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
    </article>
  );
}
