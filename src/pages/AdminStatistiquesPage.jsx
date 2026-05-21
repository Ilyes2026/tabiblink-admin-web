import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminStatistiquesPage() {
  const API = "https://tabiblink-backend.onrender.com";
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadStats = async () => {
    try {
      const res = await fetch(`${API}/api/admin/statistiques`);
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error(error);
      alert("Erreur lors du chargement des statistiques.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  if (loading) {
    return (
      <div style={pageStyle}>
        <div style={loadingStyle}>Chargement des statistiques...</div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <header style={headerStyle}>
          <div>
            <p style={badgeStyle}>Administration TabibLink</p>
            <h1 style={titleStyle}>Statistiques du système</h1>
            <p style={subtitleStyle}>
              Suivez l’utilisation générale de la plateforme : utilisateurs,
              médecins, rendez-vous et données de référence.
            </p>
          </div>

          <button onClick={() => navigate(-1)} style={backButtonStyle}>
            ← Revenir
          </button>
        </header>

        <section style={gridStyle}>
           <StatCard title="Patients" value={stats.totalPatients} icon="👤" />
           <StatCard title="Médecins" value={stats.totalMedecins} icon="🩺" />
            <StatCard title="Rendez-vous" value={stats.totalRendezVous} icon="📅" />
           <StatCard title="Spécialités" value={stats.totalSpecialites} icon="🏥" />
            <StatCard title="Évaluations" value={stats.totalEvaluations} icon="⭐" />
</section>

        <section style={mainGridStyle}>
          <div style={panelStyle}>
            <h2 style={panelTitleStyle}>État des médecins</h2>

            <ProgressLine
              label="Validés"
              value={stats.medecinsValides}
              total={stats.totalMedecins}
            />
            <ProgressLine
              label="En attente"
              value={stats.medecinsEnAttente}
              total={stats.totalMedecins}
            />
            <ProgressLine
              label="Refusés"
              value={stats.medecinsRefuses}
              total={stats.totalMedecins}
            />
          </div>

          <div style={panelStyle}>
            <h2 style={panelTitleStyle}>État des rendez-vous</h2>

            <ProgressLine
              label="En attente"
              value={stats.rendezVousEnAttente}
              total={stats.totalRendezVous}
            />
            <ProgressLine
              label="Confirmés"
              value={stats.rendezVousConfirmes}
              total={stats.totalRendezVous}
            />
            <ProgressLine
              label="Annulés"
              value={stats.rendezVousAnnules}
              total={stats.totalRendezVous}
            />
            <ProgressLine
              label="Terminés"
              value={stats.rendezVousTermines}
              total={stats.totalRendezVous}
            />
          </div>
        </section>
<section style={refPanelStyle}>
  <h2 style={panelTitleStyle}>Qualité des rendez-vous</h2>

  <div style={refGridStyle}>
    <MiniBox
      label="Note globale moyenne"
      value={`${Number(stats.moyenneNoteGlobale || 0).toFixed(1)} / 5`}
    />
    <MiniBox
      label="Ponctualité"
      value={`${Number(stats.moyennePonctualite || 0).toFixed(1)} / 5`}
    />
    <MiniBox
      label="Organisation"
      value={`${Number(stats.moyenneOrganisation || 0).toFixed(1)} / 5`}
    />
    <MiniBox
      label="Clarté"
      value={`${Number(stats.moyenneClarteInformations || 0).toFixed(1)} / 5`}
    />
  </div>
</section>
        <section style={refPanelStyle}>
          <h2 style={panelTitleStyle}>Données de référence</h2>

          <div style={refGridStyle}>
            <MiniBox label="Villes" value={stats.totalVilles} />
            <MiniBox label="Délégations" value={stats.totalDelegations} />
            <MiniBox label="Spécialités médicales" value={stats.totalSpecialites} />
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div style={cardStyle}>
      <div style={iconStyle}>{icon}</div>
      <div>
        <p style={cardTitleStyle}>{title}</p>
        <h2 style={cardValueStyle}>{value ?? 0}</h2>
      </div>
    </div>
  );
}

function ProgressLine({ label, value, total }) {
  const percent = total && total > 0 ? Math.round((value / total) * 100) : 0;

  return (
    <div style={progressContainerStyle}>
      <div style={progressHeaderStyle}>
        <span>{label}</span>
        <strong>
          {value ?? 0} ({percent}%)
        </strong>
      </div>

      <div style={progressBgStyle}>
        <div style={{ ...progressFillStyle, width: `${percent}%` }}></div>
      </div>
    </div>
  );
}

function MiniBox({ label, value }) {
  return (
    <div style={miniBoxStyle}>
      <p style={miniLabelStyle}>{label}</p>
      <h3 style={miniValueStyle}>{value ?? 0}</h3>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #EAF4FF 0%, #F8FBFF 45%, #EEF7F3 100%)",
  fontFamily: "'Segoe UI', Arial, sans-serif",
  padding: "32px",
  boxSizing: "border-box",
};

const containerStyle = {
  maxWidth: "1200px",
  margin: "0 auto",
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "20px",
  flexWrap: "wrap",
  background: "#ffffff",
  borderRadius: "26px",
  padding: "28px",
  boxShadow: "0 16px 38px rgba(15, 76, 129, 0.10)",
  marginBottom: "22px",
};

const badgeStyle = {
  margin: "0 0 10px 0",
  color: "#0F4C81",
  fontSize: "14px",
  fontWeight: "800",
  letterSpacing: "0.8px",
  textTransform: "uppercase",
};

const titleStyle = {
  margin: "0 0 10px 0",
  color: "#102A43",
  fontSize: "32px",
  fontWeight: "800",
};

const subtitleStyle = {
  margin: 0,
  color: "#52606D",
  fontSize: "16px",
  lineHeight: "1.7",
  maxWidth: "760px",
};

const backButtonStyle = {
  background: "#EAF4FF",
  color: "#0F4C81",
  border: "none",
  borderRadius: "14px",
  padding: "12px 18px",
  fontSize: "14px",
  fontWeight: "800",
  cursor: "pointer",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "18px",
  marginBottom: "22px",
};

const cardStyle = {
  background: "#ffffff",
  borderRadius: "24px",
  padding: "22px",
  display: "flex",
  alignItems: "center",
  gap: "16px",
  boxShadow: "0 16px 38px rgba(15, 76, 129, 0.10)",
};

const iconStyle = {
  width: "56px",
  height: "56px",
  borderRadius: "18px",
  background: "#EAF4FF",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "27px",
};

const cardTitleStyle = {
  margin: "0 0 6px 0",
  color: "#52606D",
  fontSize: "14px",
  fontWeight: "700",
};

const cardValueStyle = {
  margin: 0,
  color: "#102A43",
  fontSize: "32px",
  fontWeight: "900",
};

const mainGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(330px, 1fr))",
  gap: "22px",
  marginBottom: "22px",
};

const panelStyle = {
  background: "#ffffff",
  borderRadius: "26px",
  padding: "26px",
  boxShadow: "0 16px 38px rgba(15, 76, 129, 0.10)",
};

const panelTitleStyle = {
  margin: "0 0 22px 0",
  color: "#102A43",
  fontSize: "22px",
  fontWeight: "800",
};

const progressContainerStyle = {
  marginBottom: "18px",
};

const progressHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  color: "#334E68",
  fontSize: "14px",
  fontWeight: "700",
  marginBottom: "8px",
};

const progressBgStyle = {
  height: "11px",
  background: "#E5EAF0",
  borderRadius: "99px",
  overflow: "hidden",
};

const progressFillStyle = {
  height: "100%",
  background: "linear-gradient(90deg, #0F4C81, #2BB3A3)",
  borderRadius: "99px",
};

const refPanelStyle = {
  background: "#ffffff",
  borderRadius: "26px",
  padding: "26px",
  boxShadow: "0 16px 38px rgba(15, 76, 129, 0.10)",
};

const refGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "16px",
};

const miniBoxStyle = {
  background: "#F8FBFF",
  border: "1px solid #E5EAF0",
  borderRadius: "20px",
  padding: "20px",
};

const miniLabelStyle = {
  margin: "0 0 8px 0",
  color: "#52606D",
  fontSize: "14px",
  fontWeight: "700",
};

const miniValueStyle = {
  margin: 0,
  color: "#0F4C81",
  fontSize: "28px",
  fontWeight: "900",
};

const loadingStyle = {
  background: "#ffffff",
  borderRadius: "20px",
  padding: "30px",
  color: "#0F4C81",
  fontWeight: "800",
  maxWidth: "420px",
  margin: "100px auto",
  textAlign: "center",
};

export default AdminStatistiquesPage;