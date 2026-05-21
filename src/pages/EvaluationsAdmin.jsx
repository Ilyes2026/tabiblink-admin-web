import { useEffect, useState } from "react";
import axios from "axios";

function EvaluationsAdmin() {
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    chargerEvaluations();
  }, []);

  const chargerEvaluations = async () => {
    try {
      const res = await axios.get(
        "https://tabiblink-backend.onrender.com/api/evaluations-rendez-vous/admin"
      );
      setEvaluations(res.data);
    } catch (error) {
      console.error("Erreur chargement évaluations :", error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (note) => {
    const n = Number(note || 0);
    return "⭐".repeat(n) + "☆".repeat(5 - n);
  };

  return (
    <div style={styles.page}>
      <div style={styles.headerPage}>
        <div>
          <h1 style={styles.title}>Évaluations des rendez-vous</h1>
          <p style={styles.subtitle}>
            Consultez les avis envoyés par les patients après leurs rendez-vous.
          </p>
        </div>

        <div style={styles.counter}>
          {evaluations.length}
          <span> évaluations</span>
        </div>
      </div>

      {loading ? (
        <div style={styles.empty}>Chargement des évaluations...</div>
      ) : evaluations.length === 0 ? (
        <div style={styles.empty}>Aucune évaluation trouvée.</div>
      ) : (
        <div style={styles.grid}>
          {evaluations.map((e) => (
            <div key={e.id} style={styles.card}>
              <div style={styles.cardTop}>
                <div>
                  <h3 style={styles.patient}>{e.patientNomComplet}</h3>
                  <p style={styles.medecin}>Dr {e.medecinNomComplet}</p>
                  <p style={styles.location}>
                    📍 {e.ville || "Ville non précisée"} -{" "}
                    {e.delegation || "Délégation non précisée"}
                  </p>
                </div>

                <span style={styles.badge}>
                  {e.specialite || "Spécialité non précisée"}
                </span>
              </div>

              <div style={styles.notes}>
                <div style={styles.noteLine}>
                  <span>Note globale</span>
                  <strong>{renderStars(e.noteGlobale)}</strong>
                </div>
                <div style={styles.noteLine}>
                  <span>Ponctualité</span>
                  <strong>{renderStars(e.ponctualite)}</strong>
                </div>
                <div style={styles.noteLine}>
                  <span>Organisation</span>
                  <strong>{renderStars(e.organisation)}</strong>
                </div>
                <div style={styles.noteLine}>
                  <span>Clarté</span>
                  <strong>{renderStars(e.clarteInformations)}</strong>
                </div>
              </div>

              <div style={styles.commentaire}>
                💬 {e.commentaire || "Aucun commentaire."}
              </div>

              <p style={styles.date}>🕒 {e.dateEvaluation}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "34px",
    background: "linear-gradient(135deg, #F4F8F7 0%, #E8F5F3 100%)",
  },
  headerPage: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    marginBottom: "28px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "900",
    color: "#163A39",
    margin: 0,
  },
  subtitle: {
    color: "#6A8A88",
    marginTop: "8px",
    marginBottom: 0,
    fontSize: "15px",
  },
  counter: {
    background: "#FFFFFF",
    color: "#2A6F6B",
    padding: "14px 18px",
    borderRadius: "18px",
    fontSize: "24px",
    fontWeight: "900",
    boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "22px",
  },
  card: {
    background: "rgba(255,255,255,0.96)",
    borderRadius: "26px",
    padding: "24px",
    boxShadow: "0 16px 38px rgba(22,58,57,0.10)",
    border: "1px solid #DCEBE9",
  },
  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: "14px",
    alignItems: "flex-start",
  },
  patient: {
    margin: 0,
    color: "#163A39",
    fontSize: "20px",
    fontWeight: "900",
  },
  medecin: {
    margin: "7px 0 0",
    color: "#2A6F6B",
    fontWeight: "800",
  },
  location: {
    margin: "7px 0 0",
    color: "#6A8A88",
    fontSize: "14px",
    fontWeight: "600",
  },
  badge: {
    background: "#E8F5F3",
    color: "#2A6F6B",
    padding: "8px 13px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: "800",
    whiteSpace: "nowrap",
  },
  notes: {
    marginTop: "20px",
    background: "#F7FBFA",
    borderRadius: "18px",
    padding: "14px",
    border: "1px solid #E1ECEB",
  },
  noteLine: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    color: "#163A39",
    padding: "7px 0",
    fontSize: "14px",
  },
  commentaire: {
    marginTop: "16px",
    background: "#F4F8F7",
    padding: "15px",
    borderRadius: "16px",
    color: "#163A39",
    lineHeight: "1.5",
  },
  date: {
    marginTop: "14px",
    fontSize: "13px",
    color: "#8BA5A3",
  },
  empty: {
    background: "white",
    padding: "30px",
    borderRadius: "22px",
    color: "#6A8A88",
    boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
  },
};

export default EvaluationsAdmin;