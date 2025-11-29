import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, clearCart, totalPrice } = useCart();

  const handleCheckout = () => {
    if (!cart.length) return;
    alert("Serás redirigido a la pasarela de pago.");
    clearCart();
  };

  return (
    <section>
      <h2 style={{ marginBottom: "1.5rem" }}>Carrito de Compras</h2>

      {cart.length === 0 ? (
        <p>No tienes productos en la cesta.</p>
      ) : (
        <>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                  borderRadius: "0.5rem",
                  border: "1px solid #e5e7eb",
                  padding: "0.75rem 1rem",
                  background: "white",
                  position: "relative",
                }}
              >
                {/* badge unidades */}
                <span
                  style={{
                    position: "absolute",
                    top: 8,
                    left: 8,
                    background: "#1d4ed8",
                    color: "white",
                    borderRadius: "999px",
                    padding: "0 0.4rem",
                    fontSize: "0.8rem",
                  }}
                >
                  {item.quantity}
                </span>

                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: 80, objectFit: "contain" }}
                />

                <div style={{ flex: 1 }}>
                  <h3 style={{ marginTop: 0 }}>{item.title}</h3>
                  <p>Precio por unidad: ${item.price.toFixed(2)}</p>
                  <p>
                    Precio total: ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "#ef4444",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                  }}
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "1.5rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            <button
              type="button"
              onClick={clearCart}
              style={{
                borderRadius: "0.5rem",
                border: "1px solid #e5e7eb",
                padding: "0.4rem 0.8rem",
                background: "white",
                cursor: "pointer",
                fontSize: "0.85rem",
              }}
            >
              Vaciar cesta
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: "1.1rem",
                }}
              >
                Total a pagar: ${totalPrice}
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                style={{
                  borderRadius: "0.5rem",
                  border: "none",
                  padding: "0.45rem 0.9rem",
                  background: "#16a34a",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                }}
              >
                Finalizar compra
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
