import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminVillesDelegationsPage() {
  const API = "https://tabiblink-backend.onrender.com";
  const navigate = useNavigate();

  const [villes, setVilles] = useState([]);
  const [delegations, setDelegations] = useState([]);

  const [nomVille, setNomVille] = useState("");
  const [editingVilleId, setEditingVilleId] = useState(null);

  const [nomDelegation, setNomDelegation] = useState("");
  const [selectedVilleId, setSelectedVilleId] = useState("");
  const [editingDelegationId, setEditingDelegationId] = useState(null);

  const [searchVille, setSearchVille] = useState("");
  const [searchDelegation, setSearchDelegation] = useState("");
  const [filterVilleId, setFilterVilleId] = useState("");

  const [message, setMessage] = useState("");
  const [confirmBox, setConfirmBox] = useState(null);

  const loadData = async () => {
    try {
      const [villesRes, delegationsRes] = await Promise.all([
        fetch(`${API}/api/villes`),
        fetch(`${API}/api/delegations`),
      ]);

      setVilles(await villesRes.json());
      setDelegations(await delegationsRes.json());
    } catch (error) {
      console.error(error);
      showMessage("Erreur lors du chargement des données.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  const resetVilleForm = () => {
    setNomVille("");
    setEditingVilleId(null);
  };

  const resetDelegationForm = () => {
    setNomDelegation("");
    setSelectedVilleId("");
    setEditingDelegationId(null);
  };

  const saveVille = async () => {
    if (!nomVille.trim()) {
      showMessage("Veuillez saisir le nom de la ville.");
      return;
    }

    const method = editingVilleId ? "PUT" : "POST";
    const url = editingVilleId
      ? `${API}/api/villes/${editingVilleId}`
      : `${API}/api/villes`;

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nomVille }),
    });

    showMessage(
      editingVilleId ? "Ville modifiée avec succès." : "Ville ajoutée avec succès."
    );

    resetVilleForm();
    loadData();
  };

  const editVille = (ville) => {
    setEditingVilleId(ville.id);
    setNomVille(ville.nomVille);
  };

  const deleteVille = async (id) => {
    await fetch(`${API}/api/villes/${id}`, { method: "DELETE" });
    showMessage("Ville supprimée avec succès.");
    setConfirmBox(null);
    loadData();
  };

  const saveDelegation = async () => {
    if (!nomDelegation.trim() || !selectedVilleId) {
      showMessage("Veuillez saisir la délégation et choisir une ville.");
      return;
    }

    const method = editingDelegationId ? "PUT" : "POST";
    const url = editingDelegationId
      ? `${API}/api/delegations/${editingDelegationId}`
      : `${API}/api/delegations`;

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nomDelegation,
        ville: { id: selectedVilleId },
      }),
    });

    showMessage(
      editingDelegationId
        ? "Délégation modifiée avec succès."
        : "Délégation ajoutée avec succès."
    );

    resetDelegationForm();
    loadData();
  };

  const editDelegation = (delegation) => {
    setEditingDelegationId(delegation.id);
    setNomDelegation(delegation.nomDelegation);
    setSelectedVilleId(delegation.ville?.id || "");
  };

  const deleteDelegation = async (id) => {
    await fetch(`${API}/api/delegations/${id}`, { method: "DELETE" });
    showMessage("Délégation supprimée avec succès.");
    setConfirmBox(null);
    loadData();
  };

  const filteredVilles = useMemo(() => {
    return villes.filter((v) =>
      v.nomVille?.toLowerCase().includes(searchVille.toLowerCase())
    );
  }, [villes, searchVille]);

  const filteredDelegations = useMemo(() => {
    return delegations.filter((d) => {
      const matchSearch = d.nomDelegation
        ?.toLowerCase()
        .includes(searchDelegation.toLowerCase());

      const matchVille = filterVilleId
        ? String(d.ville?.id) === String(filterVilleId)
        : true;

      return matchSearch && matchVille;
    });
  }, [delegations, searchDelegation, filterVilleId]);

  return (
    <div style={pageStyle}>
      <div style={backgroundCircleOne}></div>
      <div style={backgroundCircleTwo}></div>

      <div style={containerStyle}>
        <header style={heroStyle}>
          <div>
            <p style={miniBadgeStyle}>ADMINISTRATION TABIBLINK</p>
            <h1 style={titleStyle}>Gestion des villes & délégations</h1>
            <p style={subtitleStyle}>
              Gérez les données de localisation utilisées par les médecins et les
              patients avec une interface claire, moderne et professionnelle.
            </p>
          </div>

          <div style={heroRightStyle}>
            <button onClick={() => navigate(-1)} style={backButtonStyle}>
              ← Revenir
            </button>

            <div style={heroStatsStyle}>
              <div style={heroStatCardStyle}>
                <span style={heroStatIconStyle}>🏙️</span>
                <span style={heroStatNumberStyle}>{villes.length}</span>
                <span style={heroStatLabelStyle}>Villes</span>
              </div>

              <div style={heroStatCardStyle}>
                <span style={heroStatIconStyle}>📍</span>
                <span style={heroStatNumberStyle}>{delegations.length}</span>
                <span style={heroStatLabelStyle}>Délégations</span>
              </div>
            </div>
          </div>
        </header>

        {message && <div style={toastStyle}>✅ {message}</div>}

        <div style={workspaceStyle}>
          <section style={panelStyle}>
            <div style={panelTopStyle}>
              <div>
                <p style={panelBadgeStyle}>Référentiel</p>
                <h2 style={panelTitleStyle}>Villes</h2>
              </div>
              <div style={panelIconStyle}>🏙️</div>
            </div>

            <div style={formBoxStyle}>
              <label style={labelStyle}>Nom de la ville</label>

              <div style={formRowStyle}>
                <input
                  value={nomVille}
                  onChange={(e) => setNomVille(e.target.value)}
                  placeholder="Exemple : Tunis"
                  style={inputStyle}
                />

                <button onClick={saveVille} style={primaryButtonStyle}>
                  {editingVilleId ? "Enregistrer" : "Ajouter"}
                </button>

                {editingVilleId && (
                  <button onClick={resetVilleForm} style={lightButtonStyle}>
                    Annuler
                  </button>
                )}
              </div>
            </div>

            <div style={searchAreaStyle}>
              <input
                value={searchVille}
                onChange={(e) => setSearchVille(e.target.value)}
                placeholder="🔍 Rechercher une ville..."
                style={inputStyle}
              />
            </div>

            <div style={listStyle}>
              {filteredVilles.length === 0 ? (
                <div style={emptyStyle}>Aucune ville trouvée.</div>
              ) : (
                filteredVilles.map((ville) => (
                  <div key={ville.id} style={rowCardStyle}>
                    <div>
                        <h3 style={rowTitleStyle}>{ville.nomVille}</h3>
                    </div>

                    <div style={actionsStyle}>
                      <button
                        onClick={() => editVille(ville)}
                        style={editButtonStyle}
                      >
                        Modifier
                      </button>

                      <button
                        onClick={() =>
                          setConfirmBox({
                            title: "Supprimer cette ville ?",
                            text: `La ville "${ville.nomVille}" sera supprimée. Les médecins liés seront détachés automatiquement.`,
                            action: () => deleteVille(ville.id),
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

          <section style={panelStyle}>
            <div style={panelTopStyle}>
              <div>
                <p style={panelBadgeStyle}>Localisation</p>
                <h2 style={panelTitleStyle}>Délégations</h2>
              </div>
              <div style={panelIconStyle}>📍</div>
            </div>

            <div style={formBoxStyle}>
              <label style={labelStyle}>Ville associée</label>

              <select
                value={selectedVilleId}
                onChange={(e) => setSelectedVilleId(e.target.value)}
                style={inputStyle}
              >
                <option value="">Choisir une ville</option>
                {villes.map((ville) => (
                  <option key={ville.id} value={ville.id}>
                    {ville.nomVille}
                  </option>
                ))}
              </select>

              <label style={{ ...labelStyle, marginTop: "14px" }}>
                Nom de la délégation
              </label>

              <div style={formRowStyle}>
                <input
                  value={nomDelegation}
                  onChange={(e) => setNomDelegation(e.target.value)}
                  placeholder="Exemple : Bab Bhar"
                  style={inputStyle}
                />

                <button onClick={saveDelegation} style={primaryButtonStyle}>
                  {editingDelegationId ? "Enregistrer" : "Ajouter"}
                </button>

                {editingDelegationId && (
                  <button onClick={resetDelegationForm} style={lightButtonStyle}>
                    Annuler
                  </button>
                )}
              </div>
            </div>

            <div style={filterGridStyle}>
              <input
                value={searchDelegation}
                onChange={(e) => setSearchDelegation(e.target.value)}
                placeholder="🔍 Rechercher une délégation..."
                style={inputStyle}
              />

              <select
                value={filterVilleId}
                onChange={(e) => setFilterVilleId(e.target.value)}
                style={inputStyle}
              >
                <option value="">Toutes les villes</option>
                {villes.map((ville) => (
                  <option key={ville.id} value={ville.id}>
                    {ville.nomVille}
                  </option>
                ))}
              </select>
            </div>

            <div style={listStyle}>
              {filteredDelegations.length === 0 ? (
                <div style={emptyStyle}>Aucune délégation trouvée.</div>
              ) : (
                filteredDelegations.map((delegation) => (
                  <div key={delegation.id} style={rowCardStyle}>
                    <div>
                      <h3 style={rowTitleStyle}>{delegation.nomDelegation}</h3>
                      <p style={rowTextStyle}>
                        Ville : {delegation.ville?.nomVille || "Non définie"}
                      </p>
                    </div>

                    <div style={actionsStyle}>
                      <button
                        onClick={() => editDelegation(delegation)}
                        style={editButtonStyle}
                      >
                        Modifier
                      </button>

                      <button
                        onClick={() =>
                          setConfirmBox({
                            title: "Supprimer cette délégation ?",
                            text: `La délégation "${delegation.nomDelegation}" sera supprimée. Les médecins liés seront détachés automatiquement.`,
                            action: () => deleteDelegation(delegation.id),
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
            <div style={modalWarningStyle}>!</div>
            <h2 style={modalTitleStyle}>{confirmBox.title}</h2>
            <p style={modalTextStyle}>{confirmBox.text}</p>

            <div style={modalActionsStyle}>
              <button
                onClick={() => setConfirmBox(null)}
                style={lightButtonStyle}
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
  position: "relative",
  overflow: "hidden",
  background:
    "linear-gradient(135deg, #071A2C 0%, #0F4C81 45%, #EAF6FF 45%, #F8FBFF 100%)",
  fontFamily: "'Segoe UI', Arial, sans-serif",
  padding: "34px",
  boxSizing: "border-box",
};

const backgroundCircleOne = {
  position: "absolute",
  width: "330px",
  height: "330px",
  borderRadius: "50%",
  background: "rgba(255,255,255,0.12)",
  top: "-90px",
  left: "-80px",
};

const backgroundCircleTwo = {
  position: "absolute",
  width: "420px",
  height: "420px",
  borderRadius: "50%",
  background: "rgba(15,76,129,0.10)",
  bottom: "-150px",
  right: "-120px",
};

const containerStyle = {
  position: "relative",
  zIndex: 2,
  maxWidth: "1280px",
  margin: "0 auto",
};

const heroStyle = {
  background: "rgba(255,255,255,0.16)",
  border: "1px solid rgba(255,255,255,0.24)",
  backdropFilter: "blur(18px)",
  borderRadius: "32px",
  padding: "34px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "24px",
  flexWrap: "wrap",
  boxShadow: "0 30px 80px rgba(0,0,0,0.18)",
  marginBottom: "24px",
};

const heroRightStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end",
  gap: "14px",
};

const backButtonStyle = {
  background: "#ffffff",
  color: "#0F4C81",
  border: "none",
  borderRadius: "16px",
  padding: "12px 18px",
  fontSize: "14px",
  fontWeight: "900",
  cursor: "pointer",
  boxShadow: "0 12px 28px rgba(0,0,0,0.14)",
};

const miniBadgeStyle = {
  margin: "0 0 12px",
  color: "#DDEEFF",
  fontSize: "13px",
  fontWeight: "900",
  letterSpacing: "1.2px",
};

const titleStyle = {
  margin: "0 0 12px",
  color: "#FFFFFF",
  fontSize: "38px",
  fontWeight: "900",
};

const subtitleStyle = {
  margin: 0,
  color: "rgba(255,255,255,0.88)",
  fontSize: "16px",
  lineHeight: "1.8",
  maxWidth: "760px",
};

const heroStatsStyle = {
  display: "flex",
  gap: "16px",
};

const heroStatCardStyle = {
  minWidth: "135px",
  background: "#FFFFFF",
  borderRadius: "24px",
  padding: "20px",
  textAlign: "center",
  boxShadow: "0 20px 45px rgba(0,0,0,0.14)",
};

const heroStatIconStyle = {
  display: "block",
  fontSize: "25px",
  marginBottom: "8px",
};

const heroStatNumberStyle = {
  display: "block",
  color: "#0F4C81",
  fontSize: "30px",
  fontWeight: "900",
};

const heroStatLabelStyle = {
  display: "block",
  color: "#64748B",
  fontSize: "13px",
  fontWeight: "800",
};

const toastStyle = {
  background: "#E8FFF1",
  color: "#166534",
  border: "1px solid #BBF7D0",
  padding: "15px 18px",
  borderRadius: "18px",
  fontWeight: "800",
  marginBottom: "22px",
  boxShadow: "0 14px 30px rgba(22,101,52,0.08)",
};

const workspaceStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(470px, 1fr))",
  gap: "24px",
};

const panelStyle = {
  background: "#FFFFFF",
  borderRadius: "30px",
  padding: "26px",
  boxShadow: "0 28px 70px rgba(15,76,129,0.14)",
};

const panelTopStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px",
};

const panelBadgeStyle = {
  margin: "0 0 6px",
  color: "#0F4C81",
  fontSize: "12px",
  fontWeight: "900",
  letterSpacing: "1px",
  textTransform: "uppercase",
};

const panelTitleStyle = {
  margin: 0,
  color: "#102A43",
  fontSize: "26px",
  fontWeight: "900",
};

const panelIconStyle = {
  width: "54px",
  height: "54px",
  borderRadius: "18px",
  background: "#EEF7FF",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "26px",
};

const formBoxStyle = {
  background: "linear-gradient(135deg, #F8FBFF, #EEF7FF)",
  border: "1px solid #DDECF8",
  borderRadius: "24px",
  padding: "20px",
  marginBottom: "18px",
};

const labelStyle = {
  display: "block",
  marginBottom: "8px",
  color: "#18445D",
  fontSize: "14px",
  fontWeight: "900",
};

const formRowStyle = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
};

const inputStyle = {
  flex: "1 1 220px",
  width: "100%",
  padding: "14px 15px",
  borderRadius: "16px",
  border: "1px solid #CBD5E1",
  background: "#FFFFFF",
  color: "#102A43",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};

const primaryButtonStyle = {
  background: "linear-gradient(135deg, #0F4C81, #0B6FA4)",
  color: "#FFFFFF",
  border: "none",
  borderRadius: "16px",
  padding: "14px 20px",
  fontSize: "14px",
  fontWeight: "900",
  cursor: "pointer",
  boxShadow: "0 12px 25px rgba(15,76,129,0.25)",
};

const lightButtonStyle = {
  background: "#EEF2F6",
  color: "#334E68",
  border: "none",
  borderRadius: "16px",
  padding: "14px 20px",
  fontSize: "14px",
  fontWeight: "900",
  cursor: "pointer",
};

const searchAreaStyle = {
  marginBottom: "16px",
};

const filterGridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "12px",
  marginBottom: "16px",
};

const listStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "13px",
  maxHeight: "510px",
  overflowY: "auto",
  paddingRight: "4px",
};

const rowCardStyle = {
  background: "#FFFFFF",
  border: "1px solid #E2E8F0",
  borderRadius: "22px",
  padding: "17px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "14px",
  boxShadow: "0 12px 28px rgba(15,76,129,0.07)",
};

const rowTitleStyle = {
  margin: "0 0 6px",
  color: "#102A43",
  fontSize: "17px",
  fontWeight: "900",
};

const rowTextStyle = {
  margin: 0,
  color: "#64748B",
  fontSize: "13px",
  fontWeight: "600",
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
  borderRadius: "14px",
  padding: "10px 13px",
  fontSize: "13px",
  fontWeight: "900",
  cursor: "pointer",
};

const deleteButtonStyle = {
  background: "#FEF2F2",
  color: "#B91C1C",
  border: "1px solid #FCA5A5",
  borderRadius: "14px",
  padding: "10px 13px",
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
  background: "rgba(2, 8, 23, 0.65)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
  zIndex: 9999,
};

const modalStyle = {
  width: "100%",
  maxWidth: "470px",
  background: "#FFFFFF",
  borderRadius: "32px",
  padding: "32px",
  textAlign: "center",
  boxShadow: "0 30px 90px rgba(0,0,0,0.30)",
};

const modalWarningStyle = {
  width: "62px",
  height: "62px",
  borderRadius: "50%",
  margin: "0 auto 16px",
  background: "#FFF7ED",
  color: "#C2410C",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "30px",
  fontWeight: "900",
};

const modalTitleStyle = {
  margin: "0 0 10px",
  color: "#102A43",
  fontSize: "25px",
  fontWeight: "900",
};

const modalTextStyle = {
  margin: "0 0 24px",
  color: "#52606D",
  fontSize: "15px",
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
  color: "#FFFFFF",
  border: "none",
  borderRadius: "16px",
  padding: "14px 20px",
  fontSize: "14px",
  fontWeight: "900",
  cursor: "pointer",
};

export default AdminVillesDelegationsPage;