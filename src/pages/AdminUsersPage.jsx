import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE_URL = "https://tabiblink-backend.onrender.com";

function getFileUrl(path) {
  if (!path) return null;

  const cleanPath = path.replaceAll("\\", "/");

  if (cleanPath.startsWith("http")) return cleanPath;

  if (cleanPath.startsWith("/uploads/")) {
    return `${API_BASE_URL}${cleanPath}`;
  }

  if (cleanPath.startsWith("uploads/")) {
    return `${API_BASE_URL}/${cleanPath}`;
  }

  return `${API_BASE_URL}/uploads/${cleanPath}`;
}

function AdminUsersPage() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userToRefuse, setUserToRefuse] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      let url = `${API_BASE_URL}/api/admin/utilisateurs`;

      if (filter === "PATIENT") {
        url = `${API_BASE_URL}/api/admin/utilisateurs/patients`;
      }

      if (filter === "MEDECIN") {
        url = `${API_BASE_URL}/api/admin/utilisateurs/medecins`;
      }

      const response = await axios.get(url);
      setUsers(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Erreur chargement utilisateurs :", error);
      alert("Erreur lors du chargement des utilisateurs.");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [filter]);

  const handleAction = async (type, id) => {
    try {
      if (type === "desactiver") {
        await axios.put(`${API_BASE_URL}/api/admin/utilisateurs/${id}/desactiver`);
      }

      if (type === "reactiver") {
        await axios.put(`${API_BASE_URL}/api/admin/utilisateurs/${id}/reactiver`);
      }

      if (type === "valider") {
        await axios.put(`${API_BASE_URL}/api/admin/utilisateurs/medecins/${id}/valider`);
      }

      if (type === "refuser") {
        await axios.put(`${API_BASE_URL}/api/admin/utilisateurs/medecins/${id}/refuser`);
      }

      setSelectedUser(null);
      setUserToRefuse(null);
      fetchUsers();
    } catch (error) {
      console.error("Erreur action utilisateur :", error);
      alert("Erreur lors de l’action.");
    }
  };

  const isMedecinEnAttente = (u) =>
    u.role === "MEDECIN" && u.statutCompte === "EN_ATTENTE";

  const getStatutLabel = (u) => {
    if (u.role === "MEDECIN") {
      if (u.statutCompte === "VALIDE") return "Médecin validé";
      if (u.statutCompte === "REFUSE") return "Inscription refusée";
      return "En attente";
    }

    return u.compteActif ? "Actif" : "Désactivé";
  };

  const totalPatients = users.filter((u) => u.role === "PATIENT").length;
  const totalMedecins = users.filter((u) => u.role === "MEDECIN").length;
  const totalEnAttente = users.filter((u) => isMedecinEnAttente(u)).length;

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <div style={headerStyle}>
          <div>
            <p style={eyebrowStyle}>Administration TabibLink</p>
            <h1 style={titleStyle}>Gestion des comptes utilisateurs</h1>
            <p style={subtitleStyle}>
              Consultez les détails, validez les médecins et gérez les comptes.
            </p>
          </div>

          <button onClick={() => navigate(-1)} style={backButtonStyle}>
            ← Revenir
          </button>
        </div>

        <div style={statsGridStyle}>
          <StatCard label="Patients" value={totalPatients} />
          <StatCard label="Médecins" value={totalMedecins} />
          <StatCard label="Demandes en attente" value={totalEnAttente} />
        </div>

        <div style={panelStyle}>
          <div style={panelHeaderStyle}>
            <div>
              <h2 style={panelTitleStyle}>Liste des comptes</h2>
              <p style={panelTextStyle}>
                L’admin peut vérifier les informations avant validation.
              </p>
            </div>

            <div style={filterBoxStyle}>
              <button
                style={filter === "ALL" ? activeFilterButtonStyle : filterButtonStyle}
                onClick={() => setFilter("ALL")}
              >
                Tous
              </button>

              <button
                style={filter === "PATIENT" ? activeFilterButtonStyle : filterButtonStyle}
                onClick={() => setFilter("PATIENT")}
              >
                Patients
              </button>

              <button
                style={filter === "MEDECIN" ? activeFilterButtonStyle : filterButtonStyle}
                onClick={() => setFilter("MEDECIN")}
              >
                Médecins
              </button>
            </div>
          </div>

          {loading ? (
            <div style={loadingBoxStyle}>Chargement des utilisateurs...</div>
          ) : (
            <div style={tableWrapperStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Utilisateur</th>
                    <th style={thStyle}>Email</th>
                    <th style={thStyle}>Rôle</th>
                    <th style={thStyle}>Statut</th>
                    <th style={thStyle}>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td style={emptyStyle} colSpan="5">
                        Aucun utilisateur trouvé.
                      </td>
                    </tr>
                  ) : (
                    users.map((u) => (
                      <tr key={u.id} style={rowStyle}>
                        <td style={tdStyle}>
                          <div style={userCellStyle}>
                            <div style={avatarStyle}>
                              {(u.prenom?.[0] || "") + (u.nom?.[0] || "")}
                            </div>
                            <div>
                              <div style={nameStyle}>
                                {u.nom} {u.prenom}
                              </div>
                              <div style={smallTextStyle}>ID #{u.id}</div>
                            </div>
                          </div>
                        </td>

                        <td style={tdStyle}>{u.email}</td>

                        <td style={tdStyle}>
                          <span style={roleBadgeStyle}>{u.role}</span>
                        </td>

                        <td style={tdStyle}>
                          <span
                            style={{
                              ...badgeStyle,
                              background:
                                u.role === "MEDECIN" && u.statutCompte === "REFUSE"
                                  ? "#FEE2E2"
                                  : isMedecinEnAttente(u)
                                  ? "#FEF3C7"
                                  : u.compteActif
                                  ? "#DCFCE7"
                                  : "#FEE2E2",
                              color:
                                u.role === "MEDECIN" && u.statutCompte === "REFUSE"
                                  ? "#991B1B"
                                  : isMedecinEnAttente(u)
                                  ? "#92400E"
                                  : u.compteActif
                                  ? "#166534"
                                  : "#991B1B",
                            }}
                          >
                            {getStatutLabel(u)}
                          </span>
                        </td>

                        <td style={tdStyle}>
                          <button
                            style={detailsButtonStyle}
                            onClick={() => setSelectedUser(u)}
                          >
                            Détails
                          </button>

                          {isMedecinEnAttente(u) ? (
                            <>
                              <button
                                style={validateButtonStyle}
                                onClick={() => handleAction("valider", u.id)}
                              >
                                Accepter
                              </button>

                              <button
                                style={refuseButtonStyle}
                                onClick={() => setUserToRefuse(u)}
                              >
                                Refuser
                              </button>
                            </>
                          ) : u.role !== "ADMINISTRATEUR" ? (
                            u.compteActif ? (
                              <button
                                style={disableButtonStyle}
                                onClick={() => handleAction("desactiver", u.id)}
                              >
                                Désactiver
                              </button>
                            ) : (
                              <button
                                style={reactivateButtonStyle}
                                onClick={() => handleAction("reactiver", u.id)}
                              >
                                Réactiver
                              </button>
                            )
                          ) : (
                            <span style={noActionStyle}>—</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {selectedUser && (
        <div style={modalOverlayStyle}>
          <div style={modalStyle}>
            <div style={modalHeaderStyle}>
              <div>
                <p style={eyebrowModalStyle}>Informations détaillées</p>
                <h2 style={modalTitleStyle}>
                  {selectedUser.nom} {selectedUser.prenom}
                </h2>
              </div>

              <button style={closeButtonStyle} onClick={() => setSelectedUser(null)}>
                ×
              </button>
            </div>

            <div style={detailsGridStyle}>
              <Info label="Nom complet" value={`${selectedUser.nom || ""} ${selectedUser.prenom || ""}`} />
              <Info label="Email" value={selectedUser.email} />
              <Info label="Rôle" value={selectedUser.role} />
              <Info label="Statut" value={getStatutLabel(selectedUser)} />
              <Info label="Compte actif" value={selectedUser.compteActif ? "Oui" : "Non"} />
              <Info label="Date création" value={selectedUser.dateCreation} />

              {selectedUser.role === "PATIENT" && (
                <>
                  <Info label="Téléphone" value={selectedUser.telephone} />
                  <Info label="Sexe" value={selectedUser.sexe} />
                  <Info label="Date de naissance" value={selectedUser.dateNaissance} />
                  <Info label="Adresse" value={selectedUser.adresse} full />
                </>
              )}

              {selectedUser.role === "MEDECIN" && (
                <>
                  <Info label="Matricule" value={selectedUser.matricule} />
                  <Info label="Titre" value={selectedUser.titre} />
                  <Info label="Spécialité" value={selectedUser.specialite} />
                  <Info label="Ville" value={selectedUser.ville} />
                  <Info label="Délégation" value={selectedUser.delegation} />
                  <Info label="Adresse cabinet" value={selectedUser.adresseCabinet} full />
                  <Info label="Téléphone fixe" value={selectedUser.telephoneFixe} />
                  <Info label="Téléphone mobile" value={selectedUser.telephoneMobile} />
                  <Info label="Conventionné CNAM" value={selectedUser.conventionneCnam ? "Oui" : "Non"} />
                  <Info
                    label="Durée consultation"
                    value={
                      selectedUser.dureeConsultation
                        ? `${selectedUser.dureeConsultation} min`
                        : ""
                    }
                  />
                  <Info label="Latitude" value={selectedUser.latitude} />
                  <Info label="Longitude" value={selectedUser.longitude} />
                  <Info label="Bio" value={selectedUser.bio} full />
                  <Info label="Diplômes / formations" value={selectedUser.diplomesFormations} full />

                  <FilePreview label="Photo identité" path={selectedUser.photoIdentite} />
                  <FilePreview label="Carte visite" path={selectedUser.carteVisite} />
                  <FilePreview label="Carte professionnelle" path={selectedUser.carteProfessionnelle} />
                </>
              )}
            </div>

            {selectedUser.role === "MEDECIN" &&
              selectedUser.statutCompte === "EN_ATTENTE" && (
                <div style={modalActionsStyle}>
                  <button
                    style={validateButtonStyle}
                    onClick={() => handleAction("valider", selectedUser.id)}
                  >
                    Accepter le médecin
                  </button>

                  <button
                    style={refuseButtonStyle}
                    onClick={() => setUserToRefuse(selectedUser)}
                  >
                    Refuser le médecin
                  </button>
                </div>
              )}
          </div>
        </div>
      )}

      {userToRefuse && (
        <div style={modalOverlayStyle}>
          <div style={confirmModalStyle}>
            <h2 style={confirmTitleStyle}>Refuser cette inscription ?</h2>

            <p style={confirmTextStyle}>
              Voulez-vous vraiment refuser l’inscription du médecin{" "}
              <strong>
                {userToRefuse.nom} {userToRefuse.prenom}
              </strong>{" "}
              ?
            </p>

            <div style={modalActionsStyle}>
              <button
                style={cancelButtonStyle}
                onClick={() => setUserToRefuse(null)}
              >
                Annuler
              </button>

              <button
                style={refuseButtonStyle}
                onClick={() => handleAction("refuser", userToRefuse.id)}
              >
                Confirmer le refus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div style={statCardStyle}>
      <p style={statLabelStyle}>{label}</p>
      <h2 style={statValueStyle}>{value}</h2>
    </div>
  );
}

function Info({ label, value, full }) {
  return (
    <div style={full ? infoFullStyle : infoStyle}>
      <span style={infoLabelStyle}>{label}</span>
      <strong style={infoValueStyle}>
        {value !== null && value !== undefined && value !== ""
          ? String(value)
          : "Non renseigné"}
      </strong>
    </div>
  );
}

function FilePreview({ label, path }) {
  const url = getFileUrl(path);

  return (
    <div style={infoFullStyle}>
      <span style={infoLabelStyle}>{label}</span>

      {!url ? (
        <strong style={infoValueStyle}>Non renseigné</strong>
      ) : (
        <div style={filePreviewBoxStyle}>
          <img
            src={url}
            alt={label}
            style={fileImageStyle}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />

          <a href={url} target="_blank" rel="noreferrer" style={fileLinkStyle}>
            Ouvrir le fichier
          </a>
        </div>
      )}
    </div>
  );
}

/* STYLES */
const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #EAF4FF 0%, #F8FBFF 42%, #EEF7F6 100%)",
  padding: "34px",
  fontFamily: "Segoe UI, Arial, sans-serif",
};

const containerStyle = { maxWidth: "1220px", margin: "0 auto" };

const headerStyle = {
  background: "linear-gradient(135deg, #0F4C81 0%, #1D7A8C 100%)",
  borderRadius: "28px",
  padding: "34px",
  color: "white",
  boxShadow: "0 24px 55px rgba(15,76,129,0.22)",
  marginBottom: "22px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "20px",
  flexWrap: "wrap",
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

const eyebrowStyle = {
  margin: "0 0 10px 0",
  fontSize: "13px",
  letterSpacing: "1px",
  textTransform: "uppercase",
  fontWeight: "800",
  color: "#D8F3FF",
};

const titleStyle = { margin: 0, fontSize: "36px", fontWeight: "800" };

const subtitleStyle = {
  margin: "12px 0 0 0",
  fontSize: "16px",
  color: "rgba(255,255,255,0.88)",
};

const statsGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "18px",
  marginBottom: "22px",
};

const statCardStyle = {
  background: "rgba(255,255,255,0.88)",
  border: "1px solid rgba(255,255,255,0.8)",
  borderRadius: "24px",
  padding: "22px",
  boxShadow: "0 18px 40px rgba(16,42,67,0.08)",
};

const statLabelStyle = {
  margin: "0 0 8px 0",
  color: "#64748B",
  fontWeight: "700",
};

const statValueStyle = {
  margin: 0,
  color: "#0F4C81",
  fontSize: "34px",
};

const panelStyle = {
  background: "rgba(255,255,255,0.92)",
  borderRadius: "26px",
  padding: "22px",
  boxShadow: "0 20px 45px rgba(16,42,67,0.10)",
};

const panelHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "18px",
  flexWrap: "wrap",
  marginBottom: "18px",
};

const panelTitleStyle = {
  margin: 0,
  color: "#102A43",
  fontSize: "22px",
};

const panelTextStyle = {
  margin: "6px 0 0 0",
  color: "#64748B",
};

const filterBoxStyle = { display: "flex", gap: "10px", flexWrap: "wrap" };

const filterButtonStyle = {
  background: "#EEF4FA",
  color: "#0F4C81",
  border: "1px solid #D6E4F0",
  padding: "10px 16px",
  borderRadius: "999px",
  cursor: "pointer",
  fontWeight: "800",
};

const activeFilterButtonStyle = {
  ...filterButtonStyle,
  background: "#0F4C81",
  color: "white",
  border: "1px solid #0F4C81",
};

const loadingBoxStyle = {
  padding: "40px",
  textAlign: "center",
  color: "#64748B",
  fontWeight: "700",
};

const tableWrapperStyle = {
  overflowX: "auto",
  borderRadius: "18px",
  border: "1px solid #E5EEF6",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  background: "white",
};

const thStyle = {
  background: "#F8FAFC",
  color: "#475569",
  padding: "16px",
  textAlign: "left",
  fontSize: "13px",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

const rowStyle = { borderTop: "1px solid #EEF2F7" };

const tdStyle = {
  padding: "16px",
  verticalAlign: "middle",
  color: "#334155",
};

const userCellStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
};

const avatarStyle = {
  width: "42px",
  height: "42px",
  borderRadius: "14px",
  background: "linear-gradient(135deg, #0F4C81, #2BA6A4)",
  color: "white",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontWeight: "800",
  fontSize: "13px",
  textTransform: "uppercase",
};

const nameStyle = { fontWeight: "800", color: "#102A43" };

const smallTextStyle = {
  fontSize: "12px",
  color: "#94A3B8",
  marginTop: "3px",
};

const roleBadgeStyle = {
  background: "#EEF4FA",
  color: "#0F4C81",
  padding: "7px 12px",
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: "800",
};

const badgeStyle = {
  display: "inline-block",
  padding: "8px 13px",
  borderRadius: "999px",
  fontSize: "13px",
  fontWeight: "800",
};

const detailsButtonStyle = {
  background: "#0F4C81",
  color: "white",
  border: "none",
  padding: "9px 13px",
  borderRadius: "10px",
  cursor: "pointer",
  marginRight: "8px",
  marginBottom: "6px",
  fontWeight: "800",
};

const validateButtonStyle = {
  background: "#16A34A",
  color: "white",
  border: "none",
  padding: "9px 13px",
  borderRadius: "10px",
  cursor: "pointer",
  marginRight: "8px",
  marginBottom: "6px",
  fontWeight: "800",
};

const refuseButtonStyle = {
  background: "#DC2626",
  color: "white",
  border: "none",
  padding: "9px 13px",
  borderRadius: "10px",
  cursor: "pointer",
  marginRight: "8px",
  marginBottom: "6px",
  fontWeight: "800",
};

const disableButtonStyle = {
  background: "#F59E0B",
  color: "white",
  border: "none",
  padding: "9px 13px",
  borderRadius: "10px",
  cursor: "pointer",
  marginRight: "8px",
  marginBottom: "6px",
  fontWeight: "800",
};

const reactivateButtonStyle = {
  background: "#2563EB",
  color: "white",
  border: "none",
  padding: "9px 13px",
  borderRadius: "10px",
  cursor: "pointer",
  marginRight: "8px",
  marginBottom: "6px",
  fontWeight: "800",
};

const noActionStyle = { color: "#94A3B8", fontWeight: "800" };

const emptyStyle = {
  padding: "30px",
  textAlign: "center",
  color: "#64748B",
  fontWeight: "700",
};

const modalOverlayStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(15, 23, 42, 0.45)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
  padding: "20px",
};

const modalStyle = {
  width: "min(920px, 96vw)",
  maxHeight: "90vh",
  overflowY: "auto",
  background: "white",
  borderRadius: "26px",
  padding: "24px",
  boxShadow: "0 28px 70px rgba(0,0,0,0.25)",
};

const modalHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "18px",
  gap: "16px",
};

const eyebrowModalStyle = {
  margin: "0 0 6px 0",
  fontSize: "12px",
  letterSpacing: "1px",
  textTransform: "uppercase",
  color: "#0F4C81",
  fontWeight: "900",
};

const modalTitleStyle = {
  margin: 0,
  color: "#102A43",
  fontSize: "24px",
  fontWeight: "900",
};

const closeButtonStyle = {
  width: "38px",
  height: "38px",
  borderRadius: "12px",
  border: "none",
  background: "#F1F5F9",
  color: "#0F172A",
  fontSize: "24px",
  cursor: "pointer",
  fontWeight: "900",
};

const detailsGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "14px",
};

const infoStyle = {
  background: "#F8FAFC",
  border: "1px solid #E2E8F0",
  borderRadius: "16px",
  padding: "14px",
};

const infoFullStyle = { ...infoStyle, gridColumn: "1 / -1" };

const infoLabelStyle = {
  display: "block",
  fontSize: "12px",
  color: "#64748B",
  fontWeight: "800",
  marginBottom: "6px",
  textTransform: "uppercase",
};

const infoValueStyle = {
  color: "#102A43",
  fontSize: "14px",
  lineHeight: "1.5",
  whiteSpace: "pre-wrap",
};

const modalActionsStyle = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "10px",
  marginTop: "20px",
  flexWrap: "wrap",
};

const filePreviewBoxStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const fileImageStyle = {
  maxWidth: "260px",
  maxHeight: "180px",
  objectFit: "cover",
  borderRadius: "14px",
  border: "1px solid #E2E8F0",
};

const fileLinkStyle = {
  color: "#0F4C81",
  fontWeight: "900",
  textDecoration: "none",
};

const confirmModalStyle = {
  width: "min(460px, 94vw)",
  background: "white",
  borderRadius: "26px",
  padding: "28px",
  boxShadow: "0 28px 70px rgba(0,0,0,0.25)",
};

const confirmTitleStyle = {
  margin: "0 0 12px 0",
  color: "#991B1B",
  fontSize: "24px",
  fontWeight: "900",
};

const confirmTextStyle = {
  color: "#475569",
  fontSize: "15px",
  lineHeight: "1.7",
};

const cancelButtonStyle = {
  background: "#E2E8F0",
  color: "#0F172A",
  border: "none",
  padding: "9px 13px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "800",
};

export default AdminUsersPage;