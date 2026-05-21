import { useNavigate } from "react-router-dom";

function AdminDashboardPage() {
  const navigate = useNavigate();
  const adminEmail = localStorage.getItem("adminEmail") || "admin@tabiblink.com";

  const handleLogout = () => {
    localStorage.removeItem("adminEmail");
    navigate("/connexion-admin");
  };

  const modules = [
    {
      title: "Gérer les villes",
      icon: "📍",
      description: "Consulter, ajouter et modifier les villes et délégations.",
      path: "/admin/villes",
    },
    {
      title: "Gérer les spécialités",
      icon: "🩺",
      description: "Ajouter, modifier ou supprimer les spécialités médicales.",
      path: "/admin/specialites",
    },
    {
      title: "Traiter les comptes utilisateurs",
      icon: "👥",
      description: "Valider, refuser, désactiver ou réactiver les comptes.",
      path: "/admin/users",
    },
    {
      title: "Consulter les statistiques",
      icon: "📊",
      description: "Suivre les indicateurs liés aux utilisateurs et rendez-vous.",
      path: "/admin/statistiques",
    },
    {
      title: "Paramètres du score de fiabilité",
      icon: "⭐",
      description: "Définir les règles du score de fiabilité des patients.",
      path: "/admin/parametres-score",
    },
    {
      title: "Évaluations des rendez-vous",
      icon: "💬",
      description: "Consulter les évaluations envoyées par les patients.",
      path: "/admin/evaluations",
    },
  ];

  return (
    <div style={pageStyle}>
      <div style={overlayStyle}>
        <div style={containerStyle}>
          <header style={headerStyle}>
            <div>
              <div style={topBadgeStyle}>Administration TabibLink</div>
              <h1 style={titleStyle}>Tableau de bord administrateur</h1>
              <p style={subtitleStyle}>
                Pilotez les comptes, les données de référence, les statistiques
                et les paramètres essentiels de la plateforme.
              </p>
            </div>

            <div style={adminBoxStyle}>
              <div>
                <p style={adminLabelStyle}>Connecté en tant que</p>
                <p style={adminEmailStyle}>{adminEmail}</p>
              </div>
              <button style={logoutButtonStyle} onClick={handleLogout}>
                Déconnexion
              </button>
            </div>
          </header>

          <section style={quickPanelStyle}>
            <div>
              <p style={sectionMiniTitleStyle}>Vue rapide</p>
              <h2 style={sectionTitleStyle}>Gestion générale du système</h2>
            </div>

            <div style={summaryGridStyle}>
              <SummaryCard label="Modules actifs" value="06" />
              <SummaryCard label="Espace admin" value="OK" />
              <SummaryCard label="Plateforme" value="Active" />
            </div>
          </section>

          <section style={gridStyle}>
            {modules.map((module, index) => (
              <div key={index} style={cardStyle}>
                <div style={cardTopStyle}>
                  <div style={iconStyle}>{module.icon}</div>
                  <span style={moduleNumberStyle}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 style={cardTitleStyle}>{module.title}</h3>
                <p style={cardTextStyle}>{module.description}</p>

                <button
                  style={actionButtonStyle}
                  onClick={() => navigate(module.path)}
                >
                  Ouvrir →
                </button>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ label, value }) {
  return (
    <div style={summaryCardStyle}>
      <p style={summaryLabelStyle}>{label}</p>
      <h3 style={summaryValueStyle}>{value}</h3>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  backgroundImage: "url('/admin.png')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  fontFamily: "'Segoe UI', Arial, sans-serif",
};

const overlayStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(135deg, rgba(5, 21, 38, 0.78), rgba(15, 76, 129, 0.58), rgba(4, 32, 48, 0.76))",
  padding: "34px",
  boxSizing: "border-box",
};

const containerStyle = {
  maxWidth: "1220px",
  margin: "0 auto",
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "stretch",
  gap: "24px",
  flexWrap: "wrap",
  background: "rgba(255, 255, 255, 0.13)",
  border: "1px solid rgba(255, 255, 255, 0.22)",
  borderRadius: "30px",
  padding: "34px",
  backdropFilter: "blur(16px)",
  boxShadow: "0 24px 60px rgba(0, 0, 0, 0.22)",
  marginBottom: "22px",
};

const topBadgeStyle = {
  display: "inline-block",
  background: "rgba(255, 255, 255, 0.15)",
  color: "#EAF6FF",
  border: "1px solid rgba(255,255,255,0.20)",
  borderRadius: "999px",
  padding: "8px 14px",
  fontSize: "13px",
  fontWeight: "800",
  letterSpacing: "0.7px",
  textTransform: "uppercase",
  marginBottom: "16px",
};

const titleStyle = {
  margin: "0 0 12px 0",
  color: "#ffffff",
  fontSize: "42px",
  fontWeight: "900",
  lineHeight: "1.1",
};

const subtitleStyle = {
  margin: 0,
  color: "rgba(255,255,255,0.92)",
  fontSize: "16px",
  lineHeight: "1.8",
  maxWidth: "720px",
};

const adminBoxStyle = {
  minWidth: "280px",
  background: "rgba(255,255,255,0.16)",
  border: "1px solid rgba(255,255,255,0.22)",
  borderRadius: "24px",
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  gap: "18px",
};

const adminLabelStyle = {
  margin: "0 0 6px 0",
  color: "rgba(255,255,255,0.75)",
  fontSize: "13px",
  fontWeight: "700",
};

const adminEmailStyle = {
  margin: 0,
  color: "#ffffff",
  fontSize: "15px",
  fontWeight: "800",
  wordBreak: "break-word",
};

const logoutButtonStyle = {
  background: "#ffffff",
  color: "#0F4C81",
  border: "none",
  borderRadius: "15px",
  padding: "13px 18px",
  fontSize: "14px",
  fontWeight: "900",
  cursor: "pointer",
  boxShadow: "0 12px 26px rgba(0,0,0,0.16)",
};

const quickPanelStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "20px",
  flexWrap: "wrap",
  background: "rgba(255, 255, 255, 0.94)",
  borderRadius: "28px",
  padding: "26px",
  boxShadow: "0 18px 44px rgba(0,0,0,0.16)",
  marginBottom: "22px",
};

const sectionMiniTitleStyle = {
  margin: "0 0 6px 0",
  color: "#0F4C81",
  fontSize: "13px",
  fontWeight: "900",
  textTransform: "uppercase",
  letterSpacing: "0.7px",
};

const sectionTitleStyle = {
  margin: 0,
  color: "#102A43",
  fontSize: "24px",
  fontWeight: "900",
};

const summaryGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(130px, 1fr))",
  gap: "14px",
};

const summaryCardStyle = {
  background: "#F8FBFF",
  border: "1px solid #D9EAF7",
  borderRadius: "20px",
  padding: "16px 18px",
  minWidth: "120px",
};

const summaryLabelStyle = {
  margin: "0 0 6px 0",
  color: "#52606D",
  fontSize: "13px",
  fontWeight: "700",
};

const summaryValueStyle = {
  margin: 0,
  color: "#0F4C81",
  fontSize: "24px",
  fontWeight: "900",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(255px, 1fr))",
  gap: "20px",
};

const cardStyle = {
  background: "rgba(255, 255, 255, 0.96)",
  border: "1px solid rgba(255,255,255,0.35)",
  borderRadius: "28px",
  padding: "24px",
  boxShadow: "0 18px 45px rgba(0,0,0,0.16)",
  minHeight: "230px",
  display: "flex",
  flexDirection: "column",
  transition: "0.2s ease",
};

const cardTopStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "18px",
};

const iconStyle = {
  width: "56px",
  height: "56px",
  borderRadius: "19px",
  background: "linear-gradient(135deg, #EAF4FF, #DDF7F3)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "27px",
};

const moduleNumberStyle = {
  color: "#B8C4D0",
  fontSize: "22px",
  fontWeight: "900",
};

const cardTitleStyle = {
  margin: "0 0 12px 0",
  color: "#102A43",
  fontSize: "20px",
  fontWeight: "900",
};

const cardTextStyle = {
  margin: "0 0 22px 0",
  color: "#52606D",
  fontSize: "15px",
  lineHeight: "1.7",
  flex: 1,
};

const actionButtonStyle = {
  alignSelf: "flex-start",
  background: "linear-gradient(135deg, #0F4C81, #1976A3)",
  color: "#ffffff",
  border: "none",
  borderRadius: "15px",
  padding: "13px 19px",
  fontSize: "14px",
  fontWeight: "900",
  cursor: "pointer",
  boxShadow: "0 12px 26px rgba(15, 76, 129, 0.25)",
};

export default AdminDashboardPage;