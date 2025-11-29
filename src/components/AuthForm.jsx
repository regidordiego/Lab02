import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthForm() {
  const { user, login, logout } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    } else {
      setName("");
      setEmail("");
    }
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setErrorMsg("El nombre es obligatorio.");
      return;
    }
    if (!email.includes("@")) {
      setErrorMsg("Introduce un email válido.");
      return;
    }

    setErrorMsg("");
    login(name.trim(), email.trim());

    // Tras login, llevar al usuario al home (o a donde quieras)
    navigate("/");
  };

  const handleLogout = () => {
    logout();
    setErrorMsg("");
    navigate("/");
  };

  return (
    <div
      style={{
        maxWidth: 400,
        margin: "0 auto",
        padding: "1rem 1.5rem",
        background: "white",
        borderRadius: "0.75rem",
        border: "1px solid #e5e7eb",
      }}
    >
      <h3 style={{ marginTop: 0, marginBottom: "0.75rem", textAlign: "center" }}>
        {user ? "Datos de usuario" : "Inicia sesión"}
      </h3>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.5rem" }}>
        <label style={{ fontSize: "0.85rem" }}>
          Nombre:
          <input
            type="text"
            value={name}
            disabled={!!user}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%",
              marginTop: "0.25rem",
              padding: "0.35rem 0.5rem",
              borderRadius: "0.25rem",
              border: "1px solid #d4d4d8",
            }}
          />
        </label>

        <label style={{ fontSize: "0.85rem" }}>
          Email:
          <input
            type="email"
            value={email}
            disabled={!!user}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              marginTop: "0.25rem",
              padding: "0.35rem 0.5rem",
              borderRadius: "0.25rem",
              border: "1px solid #d4d4d8",
            }}
          />
        </label>

        {errorMsg && (
          <p style={{ color: "#ef4444", fontSize: "0.8rem", margin: 0 }}>
            {errorMsg}
          </p>
        )}

        {!user ? (
          <button
            type="submit"
            style={{
              marginTop: "0.5rem",
              width: "100%",
              borderRadius: "0.25rem",
              border: "none",
              padding: "0.45rem 0.7rem",
              background: "#2563eb",
              color: "white",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Login
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={handleLogout}
              style={{
                marginTop: "0.5rem",
                width: "100%",
                borderRadius: "0.25rem",
                border: "none",
                padding: "0.45rem 0.7rem",
                background: "#2563eb",
                color: "white",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Logout
            </button>
            <p
              style={{
                marginTop: "0.5rem",
                fontSize: "0.85rem",
                textAlign: "center",
              }}
            >
              ¿Quieres cerrar sesión, {user.name}?
            </p>
          </>
        )}
      </form>
    </div>
  );
}
