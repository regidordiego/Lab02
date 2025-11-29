import { createBrowserRouter, Navigate } from "react-router-dom";
import RootLayout from "./RootLayout";

import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage";
import ErrorPage from "./pages/ErrorPage";

import { useAuth } from "./context/AuthContext";

// RUTA PROTEGIDA
export function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,

    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "product/:id",
        element: (
          <ProtectedRoute>
            <ProductDetail />
          </ProtectedRoute>
        ),
      },
      {
        path: "cart",
        element: (
          <ProtectedRoute>
            <CartPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
