import IconsList from "./IconsList";
import { useTheme } from "../context/ThemeContext";

export default function Header({ onLogoClick, onCartClick }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header
      style={{
        padding: "0.75rem 1rem",
        backgroundColor: isDark ? "#333333" : "#222222",
        color: "#ffffff",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "2rem",
        }}
      >
        {/* Logo + menú */}
        <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          <button
            onClick={onLogoClick}
            style={{
              border: "none",
              background: "transparent",
              color: "white",
              fontSize: "1.5rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            MiTienda
          </button>

          <nav
            style={{
              display: "flex",
              gap: "1rem",
              fontSize: "0.9rem",
              letterSpacing: "0.05em",
            }}
          >
            <span>INICIO</span>
            <span>CATEGORÍAS</span>
            <span>OFERTAS</span>
            <span>CONTACTO</span>
          </nav>
        </div>

        {/* Buscador + iconos */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            flex: 1,
            justifyContent: "flex-end",
          }}
        >
          <input
            type="text"
            placeholder="Buscar productos"
            style={{
              flex: 1,
              maxWidth: 400,
              padding: "0.4rem 0.9rem",
              borderRadius: "999px",
              border: "none",
              outline: "none",
            }}
          />
          <IconsList onCartClick={onCartClick} />
        </div>
      </div>
    </header>
  );
}
