import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";

export default function IconsList({ onCartClick }) {
  const { theme, toggleTheme } = useTheme();
  const { totalItems } = useCart();

  const isDark = theme === "dark";

  const iconStyle = {
    border: "none",
    background: "transparent",
    color: "white",
    cursor: "pointer",
    fontSize: "1.2rem",
  };

  return (
    <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
      <button style={iconStyle} title="Usuario">
        👤
      </button>
      <button style={iconStyle} title="Favoritos">
        ❤️
      </button>
      <button
        style={iconStyle}
        title="Modo claro/oscuro"
        onClick={toggleTheme}
      >
        {isDark ? "☀️" : "🌙"}
      </button>

      {/* Carrito con badge */}
      <button
        style={{ ...iconStyle, position: "relative", fontSize: "1.4rem" }}
        title="Carrito"
        onClick={onCartClick}
      >
        🛒
        {totalItems > 0 && (
          <span
            style={{
              position: "absolute",
              top: -6,
              right: -6,
              background: "#1d4ed8",
              color: "#fff",
              borderRadius: "999px",
              fontSize: "0.7rem",
              padding: "0 0.35rem",
              minWidth: 18,
              textAlign: "center",
            }}
          >
            {totalItems}
          </span>
        )}
      </button>
    </div>
  );
}
