import { useAuth } from "../context/AuthContext";

export default function Banner() {
  const { user } = useAuth();

  const message = user
    ? `¡${user.name}, aprovéchate de tu 20% de descuento!`
    : "Crea una cuenta para disfrutar de nuestros descuentos";

  return (
    <section
      style={{
        background: "linear-gradient(90deg, #020617, #1e293b)",
        color: "white",
        padding: "0.9rem 1rem",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          textAlign: "center",
          fontWeight: 600,
        }}
      >
        {message}
      </div>
    </section>
  );
}
