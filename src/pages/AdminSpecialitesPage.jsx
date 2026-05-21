import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminSpecialitesPage() {
  const API = "https://tabiblink-backend.onrender.com";
  const navigate = useNavigate();

  const [specialites, setSpecialites] = useState([]);
  const [nomFr, setNomFr] = useState("");
  const [nomAr, setNomAr] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [confirmBox, setConfirmBox] = useState(null);

  const loadSpecialites = async () => {
    try {
      const res = await fetch(`${API}/api/specialites`);
      setSpecialites(await res.json());
    } catch (error) {
      console.error(error);
      showMessage("Erreur lors du chargement des spécialités.");
    }
  };

  useEffect(() => {
    loadSpecialites();
  }, []);

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  const resetForm = () => {
    setNomFr("");
    setNomAr("");
    setEditingId(null);
  };

  const saveSpecialite = async () => {
    if (!nomFr.trim()) {
      showMessage("Veuillez saisir le nom en français.");
      return;
    }

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `${API}/api/specialites/${editingId}`
      : `${API}/api/specialites`;

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nomFr, nomAr }),
    });

    showMessage(
      editingId
        ? "Spécialité modifiée avec succès."
        : "Spécialité ajoutée avec succès."
    );

    resetForm();
    loadSpecialites();
  };

  const editSpecialite = (specialite) => {
    setEditingId(specialite.id);
    setNomFr(specialite.nomFr || "");
    setNomAr(specialite.nomAr || "");
  };

  const deleteSpecialite = async (id) => {
    await fetch(`${API}/api/specialites/${id}`, {
      method: "DELETE",
    });

    setConfirmBox(null);
    showMessage("Spécialité supprimée avec succès.");
    loadSpecialites();
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <header style={headerStyle}>
          <div>
            <p style={badgeStyle}>Administration TabibLink</p>
            <h1 style={titleStyle}>Gestion des spécialités</h1>
            <p style={subtitleStyle}>
              Ajoutez, modifiez et organisez les spécialités médicales affichées
              dans l’application.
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
              <div style={panelIconStyle}>🩺</div>
              <div>
                <h2 style={panelTitleStyle}>
                  {editingId ? "Modifier une spécialité" : "Nouvelle spécialité"}
                </h2>
                <p style={panelTextStyle}>
                  Saisissez le nom en français et en arabe.
                </p>
              </div>
            </div>

            <label style={labelStyle}>Nom en français *</label>
            <input
              value={nomFr}
              onChange={(e) => setNomFr(e.target.value)}
              placeholder="Exemple : Cardiologie"
              style={inputStyle}
            />

            <label style={labelStyle}>Nom en arabe</label>
            <input
              value={nomAr}
              onChange={(e) => setNomAr(e.target.value)}
              placeholder="Exemple : طب القلب"
              style={inputStyle}
              dir="rtl"
            />

            <div style={formActionsStyle}>
              <button onClick={saveSpecialite} style={primaryButtonStyle}>
                {editingId ? "Enregistrer" : "Ajouter"}
              </button>

              {editingId && (
                <button onClick={resetForm} style={secondaryButtonStyle}>
                  Annuler
                </button>
              )}
            </div>
          </section>

          <section style={listPanelStyle}>
            <div style={listHeaderStyle}>
              <div>
                <h2 style={panelTitleStyle}>Liste des spécialités</h2>
                <p style={panelTextStyle}>
                  Total : {specialites.length} spécialité(s)
                </p>
              </div>

              <div style={countBadgeStyle}>{specialites.length}</div>
            </div>

            <div style={listStyle}>
              {specialites.length === 0 ? (
                <div style={emptyStyle}>Aucune spécialité trouvée.</div>
              ) : (
                specialites.map((specialite) => (
                  <div key={specialite.id} style={specialiteCardStyle}>
                    <div style={specialiteIconStyle}>+</div>

                    <div style={specialiteInfoStyle}>
                      <h3 style={specialiteTitleStyle}>{specialite.nomFr}</h3>
                      <p style={specialiteTextStyle}>
                        {specialite.nomAr || "Nom arabe non défini"}
                      </p>
                    </div>

                    <div style={actionsStyle}>
                      <button
                        onClick={() => editSpecialite(specialite)}
                        style={editButtonStyle}
                      >
                        Modifier
                      </button>

                      <button
                        onClick={() =>
                          setConfirmBox({
                            title: "Supprimer cette spécialité ?",
                            text: `La spécialité "${specialite.nomFr}" sera supprimée. Les médecins liés seront détachés automatiquement.`,
                            action: () => deleteSpecialite(specialite.id),
                          })
                        }
                        style={deleteButtonStyle}
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>

      {confirmBox && (
        <div style={modalOverlayStyle}>
          <div style={modalStyle}>
            <div style={modalIconStyle}>!</div>
            <h2 style={modalTitleStyle}>{confirmBox.title}</h2>
            <p style={modalTextStyle}>{confirmBox.text}</p>

            <div style={modalActionsStyle}>
              <button
                onClick={() => setConfirmBox(null)}
                style={secondaryButtonStyle}
              >
                Annuler
              </button>

              <button onClick={confirmBox.action} style={modalDeleteButtonStyle}>
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "#F3F7FB",
  padding: "30px",
  fontFamily: "'Segoe UI', Arial, sans-serif",
  boxSizing: "border-box",
};

const containerStyle = {
  maxWidth: "1220px",
  margin: "0 auto",
};

const headerStyle = {
  background: "linear-gradient(135deg, #0F4C81, #0B6FA4)",
  borderRadius: "28px",
  padding: "30px",
  color: "#ffffff",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "20px",
  flexWrap: "wrap",
  boxShadow: "0 24px 55px rgba(15,76,129,0.22)",
  marginBottom: "22px",
};

const badgeStyle = {
  margin: "0 0 10px",
  fontSize: "13px",
  fontWeight: "900",
  letterSpacing: "1px",
  textTransform: "uppercase",
  color: "#DDEEFF",
};

const titleStyle = {
  margin: "0 0 10px",
  fontSize: "34px",
  fontWeight: "900",
};

const subtitleStyle = {
  margin: 0,
  maxWidth: "720px",
  color: "rgba(255,255,255,0.9)",
  lineHeight: "1.7",
};

const backButtonStyle = {
  background: "#ffffff",
  color: "#0F4C81",
  border: "none",
  borderRadius: "16px",
  padding: "13px 20px",
  fontSize: "14px",
  fontWeight: "900",
  cursor: "pointer",
  boxShadow: "0 12px 28px rgba(0,0,0,0.14)",
};

const messageStyle = {
  background: "#E8FFF1",
  color: "#166534",
  border: "1px solid #BBF7D0",
  padding: "14px 18px",
  borderRadius: "16px",
  fontWeight: "800",
  marginBottom: "20px",
};

const mainGridStyle = {
  display: "grid",
  gridTemplateColumns: "390px 1fr",
  gap: "22px",
  alignItems: "start",
};

const formPanelStyle = {
  background: "#ffffff",
  borderRadius: "26px",
  padding: "24px",
  boxShadow: "0 18px 45px rgba(15,76,129,0.08)",
};

const listPanelStyle = {
  background: "#ffffff",
  borderRadius: "26px",
  padding: "24px",
  boxShadow: "0 18px 45px rgba(15,76,129,0.08)",
};

const panelHeaderStyle = {
  display: "flex",
  alignItems: "center",
  gap: "14px",
  marginBottom: "22px",
};

const panelIconStyle = {
  width: "54px",
  height: "54px",
  borderRadius: "18px",
  background: "#EAF6FF",
  color: "#0F4C81",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "26px",
};

const panelTitleStyle = {
  margin: "0 0 6px",
  color: "#102A43",
  fontSize: "22px",
  fontWeight: "900",
};

const panelTextStyle = {
  margin: 0,
  color: "#64748B",
  fontSize: "14px",
};

const labelStyle = {
  display: "block",
  margin: "16px 0 8px",
  color: "#18445D",
  fontSize: "14px",
  fontWeight: "800",
};

const inputStyle = {
  width: "100%",
  padding: "14px 15px",
  borderRadius: "16px",
  border: "1px solid #CBD5E1",
  background: "#ffffff",
  color: "#102A43",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};

const formActionsStyle = {
  display: "flex",
  gap: "10px",
  marginTop: "20px",
  flexWrap: "wrap",
};

const primaryButtonStyle = {
  background: "#0F4C81",
  color: "#ffffff",
  border: "none",
  borderRadius: "15px",
  padding: "13px 18px",
  fontSize: "14px",
  fontWeight: "900",
  cursor: "pointer",
};

const secondaryButtonStyle = {
  background: "#EEF2F6",
  color: "#334E68",
  border: "none",
  borderRadius: "15px",
  padding: "13px 18px",
  fontSize: "14px",
  fontWeight: "900",
  cursor: "pointer",
};

const listHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "14px",
  marginBottom: "18px",
};

const countBadgeStyle = {
  minWidth: "54px",
  height: "54px",
  borderRadius: "18px",
  background: "#EAF6FF",
  color: "#0F4C81",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "24px",
  fontWeight: "900",
};

const listStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  maxHeight: "560px",
  overflowY: "auto",
  paddingRight: "4px",
};

const specialiteCardStyle = {
  background: "#ffffff",
  border: "1px solid #E2E8F0",
  borderRadius: "20px",
  padding: "16px",
  display: "grid",
  gridTemplateColumns: "44px 1fr auto",
  gap: "14px",
  alignItems: "center",
  boxShadow: "0 10px 24px rgba(15,76,129,0.05)",
};

const specialiteIconStyle = {
  width: "44px",
  height: "44px",
  borderRadius: "15px",
  background: "#F0F7FC",
  color: "#0F4C81",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "24px",
  fontWeight: "900",
};

const specialiteInfoStyle = {
  minWidth: 0,
};

const specialiteTitleStyle = {
  margin: "0 0 5px",
  color: "#102A43",
  fontSize: "17px",
  fontWeight: "900",
};

const specialiteTextStyle = {
  margin: 0,
  color: "#64748B",
  fontSize: "14px",
};

const actionsStyle = {
  display: "flex",
  gap: "8px",
  flexWrap: "wrap",
  justifyContent: "flex-end",
};

const editButtonStyle = {
  background: "#FFF7ED",
  color: "#C2410C",
  border: "1px solid #FDBA74",
  borderRadius: "13px",
  padding: "9px 12px",
  fontSize: "13px",
  fontWeight: "900",
  cursor: "pointer",
};

const deleteButtonStyle = {
  background: "#FEF2F2",
  color: "#B91C1C",
  border: "1px solid #FCA5A5",
  borderRadius: "13px",
  padding: "9px 12px",
  fontSize: "13px",
  fontWeight: "900",
  cursor: "pointer",
};

const emptyStyle = {
  background: "#F8FAFC",
  color: "#64748B",
  padding: "18px",
  borderRadius: "18px",
  fontWeight: "700",
};

const modalOverlayStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(15,23,42,0.58)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
  zIndex: 9999,
};

const modalStyle = {
  width: "100%",
  maxWidth: "460px",
  background: "#ffffff",
  borderRadius: "28px",
  padding: "30px",
  textAlign: "center",
  boxShadow: "0 30px 80px rgba(0,0,0,0.25)",
};

const modalIconStyle = {
  width: "60px",
  height: "60px",
  borderRadius: "50%",
  background: "#FFF7ED",
  color: "#C2410C",
  margin: "0 auto 16px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "30px",
  fontWeight: "900",
};

const modalTitleStyle = {
  margin: "0 0 10px",
  color: "#102A43",
  fontSize: "24px",
  fontWeight: "900",
};

const modalTextStyle = {
  margin: "0 0 24px",
  color: "#52606D",
  lineHeight: "1.7",
};

const modalActionsStyle = {
  display: "flex",
  justifyContent: "center",
  gap: "12px",
  flexWrap: "wrap",
};

const modalDeleteButtonStyle = {
  background: "#DC2626",
  color: "#ffffff",
  border: "none",
  borderRadius: "15px",
  padding: "13px 18px",
  fontSize: "14px",
  fontWeight: "900",
  cursor: "pointer",
};

export default AdminSpecialitesPage;