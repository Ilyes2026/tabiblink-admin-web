import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("https://tabiblink-backend.onrender.com/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          motDePasse,
        }),
      });

      const result = await response.text();

      if (
        response.ok &&
        result.includes("Connexion réussie") &&
        result.includes("ADMINISTRATEUR")
      ) {
        localStorage.setItem("adminEmail", email);
        setMessage("Connexion réussie. Redirection...");

        setTimeout(() => {
          navigate("/espace-admin");
        }, 800);
      } else {
        setMessage(result || "Email ou mot de passe incorrect.");
      }
    } catch (error) {
      setMessage("Erreur de connexion avec le serveur.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={pageStyle}>
      <div style={overlayStyle}>
        <div style={cardStyle}>
          <img
            src="/logo_tabiblink.png"
            alt="TabibLink"
            style={logoStyle}
          />

          <p style={badgeStyle}>Accès administrateur</p>
          <h1 style={titleStyle}>Connexion admin</h1>
          <p style={subtitleStyle}>
            Connectez-vous pour gérer les villes, les spécialités, les comptes
            utilisateurs et les paramètres de la plateforme.
          </p>

          <form onSubmit={handleLogin} style={formStyle}>
            <input
              type="email"
              placeholder="Adresse e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={inputStyle}
            />

            <input
              type="password"
              placeholder="Mot de passe"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              required
              style={inputStyle}
            />

            <button type="submit" style={buttonStyle} disabled={loading}>
              {loading ? "Connexion..." : "Se connecter"}
            </button>
          </form>

          {message && <p style={messageStyle}>{message}</p>}
        </div>
      </div>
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
  width: "100%",
  background: "rgba(8, 35, 61, 0.38)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
  boxSizing: "border-box",
};

const cardStyle = {
  width: "100%",
  maxWidth: "460px",
  background: "rgba(255,255,255,0.96)",
  borderRadius: "24px",
  padding: "42px 32px",
  boxShadow: "0 20px 45px rgba(0,0,0,0.18)",
  textAlign: "center",
};

const logoStyle = {
  width: "250px",
  marginBottom: "10px",
};

const badgeStyle = {
  margin: "0 0 10px 0",
  fontSize: "13px",
  fontWeight: "700",
  color: "#0F4C81",
  textTransform: "uppercase",
  letterSpacing: "0.8px",
};

const titleStyle = {
  margin: "0 0 10px 0",
  fontSize: "30px",
  color: "#102A43",
};

const subtitleStyle = {
  margin: "0 0 26px 0",
  color: "#52606D",
  fontSize: "15px",
  lineHeight: "1.7",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "14px",
};

const inputStyle = {
  padding: "14px 16px",
  borderRadius: "12px",
  border: "1px solid #D9E2EC",
  fontSize: "15px",
  outline: "none",
};

const buttonStyle = {
  marginTop: "8px",
  padding: "14px 16px",
  borderRadius: "12px",
  border: "none",
  background: "#0F4C81",
  color: "#ffffff",
  fontSize: "15px",
  fontWeight: "700",
  cursor: "pointer",
};

const messageStyle = {
  marginTop: "18px",
  fontSize: "14px",
  color: "#D64545",
};

export default AdminLoginPage;