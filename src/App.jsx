import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminProtectedRoute from "./pages/AdminProtectedRoute";
import AdminUsersPage from "./pages/AdminUsersPage";
import AdminSpecialitesPage from "./pages/AdminSpecialitesPage";
import AdminVillesDelegationsPage from "./pages/AdminVillesDelegationsPage";
import AdminParametresScorePage from "./pages/AdminParametresScorePage";
import AdminStatistiquesPage from "./pages/AdminStatistiquesPage";
import EvaluationsAdmin from "./pages/EvaluationsAdmin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/connexion-admin" replace />} />

        <Route path="/connexion-admin" element={<AdminLoginPage />} />

        <Route
          path="/test"
          element={
            <div style={{ background: "white", color: "black", padding: 50 }}>
              <h1>TEST OK</h1>
            </div>
          }
        />

        <Route
          path="/espace-admin"
          element={
            <AdminProtectedRoute>
              <AdminDashboardPage />
            </AdminProtectedRoute>
          }
        />

        <Route path="/admin/users" element={<AdminUsersPage />} />
        <Route path="/admin/specialites" element={<AdminSpecialitesPage />} />
        <Route path="/admin/villes" element={<AdminVillesDelegationsPage />} />
        <Route path="/admin/parametres-score" element={<AdminParametresScorePage />} />
        <Route path="/admin/statistiques" element={<AdminStatistiquesPage />} />

        <Route
          path="/admin/evaluations"
          element={
            <AdminProtectedRoute>
              <EvaluationsAdmin />
            </AdminProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;