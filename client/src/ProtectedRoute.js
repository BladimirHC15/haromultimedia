import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ redirectPath = "/" }) => {
  const [isAuth, setIsAuth] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/check-auth", {
          credentials: "include", // Envia la cookie automáticamente
        });

        // Si el backend responde con error (401/403), lanzamos excepción
        if (!res.ok) throw new Error("No autorizado");

        const data = await res.json();
        setIsAuth(data.authenticated); // true o false
      } catch (err) {
        console.error("Error verificando sesión:", err);
        setIsAuth(false);
      }
    };
    checkAuth();
  }, []);

  if (isAuth === null) {
    return <div>Cargando...</div>;
  }

  // Si no está autenticado → redirige al login
  if (!isAuth) {
    return <Navigate to={redirectPath} replace />;
  }

  // Si está autenticado → renderiza las rutas hijas
  return <Outlet />;
};

export default ProtectedRoute;