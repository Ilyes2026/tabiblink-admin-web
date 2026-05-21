import { Navigate } from "react-router-dom";

function AdminProtectedRoute({ children }) {
  const adminEmail = localStorage.getItem("adminEmail");

  if (!adminEmail) {
    return <Navigate to="/connexion-admin" replace />;
  }

  return children;
}

export default AdminProtectedRoute;