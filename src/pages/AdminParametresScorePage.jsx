import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminParametresScorePage() {
  const API = "https://tabiblink-backend.onrender.com";
  const navigate = useNavigate();

  const [form, setForm] = useState({
    scoreInitial: 100,
    penaliteAnnulationTardive: 20,
    penaliteAbsence: 30,
    heuresAnnulationTardive: 24,
    seuilTresFiable: 80,
    seuilFiable: 60,
    seuilMoyen: 40,
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  const loadParametres = async () => {
    try {
      const res = await fetch(`${API}/api/admin/parametres-score`);
      const data = await res.json();

      setForm({
        scoreInitial: data.scoreInitial ?? 100,
        penaliteAnnulationTardive: data.penaliteAnnulationTardive ?? 20,
        penaliteAbsence: data.penaliteAbsence ?? 30,
        heuresAnnulationTardive: data.heuresAnnulationTardive ?? 24,
        seuilTresFiable: data.seuilTresFiable ?? 80,
        seuilFiable: data.seuilFiable ?? 60,
        seuilMoyen: data.seuilMoyen ?? 40,
      });
    } catch (error) {
      console.error(error);
      showMessage("Erreur lors du chargement des paramètres.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadParametres();
  }, []);

  const handleChange = (field, value) => {
    setForm({
      ...form,
      [field]: Number(value),
    });
  };

  const saveParametres = async () => {
    if (
      form.seuilTresFiable <= form.seuilFiable ||
      form.seuilFiable <= form.seuilMoyen
    ) {
      showMessage("Les seuils doivent être : Très fiable > Fiable > Moyen.");
      return;
    }

    try {
      await fetch(`${API}/api/admin/parametres-score`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      showMessage("Paramètres du score enregistrés avec succès.");
      loadParametres();
    } catch (error) {
      console.error(error);
      showMessage("Erreur lors de l’enregistrement.");
    }
  };

  if (loading) {
    return (
      <div style={pageStyle}>
        <div style={loadingStyle}>Chargement des paramètres...</div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <header style={headerStyle}>
          <div>
            <p style={badgeStyle}>Administration TabibLink</p>
            <h1 style={titleStyle}>Paramètres du score de fiabilité</h1>
            <p style={subtitleStyle}>
              Configurez les règles utilisées pour calculer le score de
              fiabilité des patients selon leur comportement avec les
              rendez-vous.
            </p>
          </div>

          <button onClick={() => navigate(-1)} style={backButtonStyle}>
            ← Revenir
          </button>
        </header>

        {message && <div style={messageStyle}>✅ {message}</div>}

        <div style={mainGridStyle}>
          <section style={formPanelStyle}>
            <div style={panelHeaderStyle}>
              <div style={panelIconStyle}>⭐</div>
              <div>
                <h2 style={panelTitleStyle}>Règles de calcul</h2>
                <p style={panelTextStyle}>
                  Modifiez les valeurs appliquées automatiquement au score.
                </p>
              </div>
            </div>

            <div style={inputGridStyle}>
              <Field
                label="Score initial"
                value={form.scoreInitial}
                onChange={(v) => handleChange("scoreInitial", v)}
              />

              <Field
                label="Pénalité annulation tardive"
                value={form.penaliteAnnulationTardive}
                onChange={(v) => handleChange("penaliteAnnulationTardive", v)}
              />

              <Field
                label="Pénalité absence"
                value={form.penaliteAbsence}
                onChange={(v) => handleChange("penaliteAbsence", v)}
              />

              <Field
                label="Annulation tardive avant RDV (heures)"
                value={form.heuresAnnulationTardive}
                onChange={(v) => handleChange("heuresAnnulationTardive", v)}
              />
            </div>

            <div style={separatorStyle}></div>

            <h3 style={sectionTitleStyle}>Seuils de classement</h3>

            <div style={inputGridStyle}>
              <Field
                label="Très fiable à partir de"
                value={form.seuilTresFiable}
                onChange={(v) => handleChange("seuilTresFiable", v)}
              />

              <Field
                label="Fiable à partir de"
                value={form.seuilFiable}
                onChange={(v) => handleChange("seuilFiable", v)}
              />

              <Field
                label="Moyen à partir de"
                value={form.seuilMoyen}
                onChange={(v) => handleChange("seuilMoyen", v)}
              />
            </div>

            <button style={saveButtonStyle} onClick={saveParametres}>
              Enregistrer les paramètres
            </button>
          </section>

          <aside style={previewPanelStyle}>
            <h2 style={previewTitleStyle}>Aperçu</h2>

            <div style={scoreCardStyle}>
              <p style={scoreLabelStyle}>Score initial</p>
              <h1 style={scoreValueStyle}>{form.scoreInitial}/100</h1>
            </div>

            <div style={ruleBoxStyle}>
              <p style={ruleTextStyle}>
                Une annulation est considérée tardive si elle est faite moins de{" "}
                <strong>{form.heuresAnnulationTardive} heures</strong> avant le
                rendez-vous.
              </p>

              <p style={ruleTextStyle}>
                Chaque annulation tardive retire{" "}
                <strong>{form.penaliteAnnulationTardive} points</strong>.
              </p>
            </div>

            <div style={levelsStyle}>
              <Level label="Très fiable" value={`≥ ${form.seuilTresFiable}`} />
              <Level label="Fiable" value={`≥ ${form.seuilFiable}`} />
              <Level label="Moyen" value={`≥ ${form.seuilMoyen}`} />
              <Level label="Faible" value={`< ${form.seuilMoyen}`} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={inputStyle}
      />
    </div>
  );
}

function Level({ label, value }) {
  return (
    <div style={levelRowStyle}>
      <span>{label}</span>
      <strong>{value}</strong>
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

const messageStyle = {
  background: "#E8F8F0",
  color: "#146C43",
  border: "1px solid #B7E4C7",
  borderRadius: "16px",
  padding: "14px 18px",
  marginBottom: "20px",
  fontWeight: "700",
};

const mainGridStyle = {
  display: "grid",
  gridTemplateColumns: "2fr 1fr",
  gap: "22px",
};

const formPanelStyle = {
  background: "#ffffff",
  borderRadius: "26px",
  padding: "28px",
  boxShadow: "0 16px 38px rgba(15, 76, 129, 0.10)",
};

const previewPanelStyle = {
  background: "#ffffff",
  borderRadius: "26px",
  padding: "28px",
  boxShadow: "0 16px 38px rgba(15, 76, 129, 0.10)",
  height: "fit-content",
};

const panelHeaderStyle = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
  marginBottom: "24px",
};

const panelIconStyle = {
  width: "54px",
  height: "54px",
  borderRadius: "18px",
  background: "#EAF4FF",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "26px",
};

const panelTitleStyle = {
  margin: "0 0 6px 0",
  color: "#102A43",
  fontSize: "22px",
  fontWeight: "800",
};

const panelTextStyle = {
  margin: 0,
  color: "#6B7280",
  fontSize: "14px",
};

const inputGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
  gap: "18px",
};

const labelStyle = {
  display: "block",
  marginBottom: "8px",
  color: "#334E68",
  fontSize: "14px",
  fontWeight: "800",
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "13px 14px",
  borderRadius: "14px",
  border: "1px solid #D9E2EC",
  outline: "none",
  color: "#102A43",
  fontSize: "15px",
  background: "#F8FBFF",
};

const separatorStyle = {
  height: "1px",
  background: "#E5EAF0",
  margin: "28px 0",
};

const sectionTitleStyle = {
  margin: "0 0 18px 0",
  color: "#102A43",
  fontSize: "19px",
  fontWeight: "800",
};

const saveButtonStyle = {
  marginTop: "26px",
  background: "#0F4C81",
  color: "#ffffff",
  border: "none",
  borderRadius: "15px",
  padding: "14px 22px",
  fontSize: "15px",
  fontWeight: "800",
  cursor: "pointer",
  boxShadow: "0 12px 25px rgba(15, 76, 129, 0.22)",
};

const previewTitleStyle = {
  margin: "0 0 18px 0",
  color: "#102A43",
  fontSize: "22px",
  fontWeight: "800",
};

const scoreCardStyle = {
  background: "linear-gradient(135deg, #0F4C81, #1976A3)",
  borderRadius: "22px",
  padding: "24px",
  color: "#ffffff",
  marginBottom: "18px",
};

const scoreLabelStyle = {
  margin: "0 0 8px 0",
  fontSize: "14px",
  opacity: 0.9,
};

const scoreValueStyle = {
  margin: 0,
  fontSize: "42px",
  fontWeight: "900",
};

const ruleBoxStyle = {
  background: "#F8FBFF",
  border: "1px solid #E5EAF0",
  borderRadius: "18px",
  padding: "18px",
  marginBottom: "18px",
};

const ruleTextStyle = {
  margin: "0 0 12px 0",
  color: "#334E68",
  fontSize: "14px",
  lineHeight: "1.7",
};

const levelsStyle = {
  display: "grid",
  gap: "10px",
};

const levelRowStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "#F8FBFF",
  border: "1px solid #E5EAF0",
  borderRadius: "14px",
  padding: "13px 15px",
  color: "#334E68",
  fontSize: "14px",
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

export default AdminParametresScorePage;