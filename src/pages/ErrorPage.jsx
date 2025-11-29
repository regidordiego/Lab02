import { useRouteError, Link } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  return (
    <div style={{ textAlign: "center", marginTop: "3rem" }}>
      <h1>Error 404</h1>
      <p>Página no encontrada</p>

      <p style={{ opacity: 0.6 }}>
        {error?.statusText || error?.message}
      </p>

      <Link to="/">Volver al inicio</Link>
    </div>
  );
}
