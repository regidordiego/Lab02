import { useTheme } from "../context/ThemeContext";

export default function Footer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer
      style={{
        backgroundColor: isDark ? "#111827" : "#222222",
        color: isDark ? "#d1d5db" : "#e5e7eb",
        padding: "1.5rem 1rem",
        marginTop: "auto",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          gap: "2rem",
          fontSize: "0.9rem",
        }}
      >
        <div>
          <h4>Contacto</h4>
          <p>Email: info@mitienda.com</p>
          <p>Teléfono: +34 123 456 789</p>
        </div>
        <div>
          <h4>Redes Sociales</h4>
          <p>Facebook</p>
          <p>Twitter</p>
          <p>Instagram</p>
        </div>
        <div>
          <h4>Dirección</h4>
          <p>Calle Principal, 123</p>
          <p>Ciudad, País</p>
        </div>
      </div>

      <div
        style={{
          marginTop: "1rem",
          textAlign: "center",
          fontSize: "0.8rem",
          opacity: 0.8,
        }}
      >
        © 2023 MiTienda. Todos los derechos reservados.
      </div>
    </footer>
  );
}
