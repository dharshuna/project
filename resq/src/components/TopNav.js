import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function TopNav({ title = "" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <>
      <div style={styles.nav}>
        <div style={styles.left}>
          <div style={styles.logo}>🌊</div>
          <div style={styles.brand}>RESQ</div>
          {title && <div style={styles.title}>{title}</div>}
        </div>

        <div style={styles.links}>
          <Link to="/home" style={styles.link}>
            🏠 Home
          </Link>
          <Link to="/map" style={styles.link}>
            🗺️ Map
          </Link>
          <Link to="/shelters" style={styles.link}>
            🏢 Shelters
          </Link>
          <Link to="/history" style={styles.link}>
            📋 History
          </Link>
          <Link to="/profile" style={styles.link}>
            👤 Profile
          </Link>
          <button style={styles.logoutBtn} onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>

        <button
          style={styles.mobileMenuBtn}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          ☰
        </button>
      </div>

      {mobileMenuOpen && (
        <div style={styles.mobileMenu}>
          <Link to="/home" style={styles.mobileLink}>
            🏠 Home
          </Link>
          <Link to="/map" style={styles.mobileLink}>
            🗺️ Map
          </Link>
          <Link to="/shelters" style={styles.mobileLink}>
            🏢 Shelters
          </Link>
          <Link to="/history" style={styles.mobileLink}>
            📋 History
          </Link>
          <Link to="/profile" style={styles.mobileLink}>
            👤 Profile
          </Link>
          <button style={styles.mobileLogoutBtn} onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      )}
    </>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 100,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: 12
  },
  logo: {
    fontSize: 24,
    fontWeight: "bold"
  },
  brand: {
    fontWeight: 700,
    fontSize: 16,
    letterSpacing: 1
  },
  title: {
    marginLeft: 12,
    fontSize: 13,
    opacity: 0.95,
    fontWeight: 400
  },
  links: {
    display: "flex",
    gap: 12,
    alignItems: "center"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: 13,
    fontWeight: 500,
    padding: "6px 12px",
    borderRadius: 6,
    transition: "all 0.2s",
    cursor: "pointer"
  },
  logoutBtn: {
    color: "white",
    background: "rgba(255,255,255,0.2)",
    border: "none",
    padding: "6px 12px",
    borderRadius: 6,
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    transition: "all 0.2s"
  },
  mobileMenuBtn: {
    display: "none",
    background: "transparent",
    border: "none",
    color: "white",
    fontSize: 24,
    cursor: "pointer"
  },
  mobileMenu: {
    display: "none",
    flexDirection: "column",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: 12,
    gap: 8,
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  },
  mobileLink: {
    color: "white",
    textDecoration: "none",
    padding: 10,
    borderRadius: 6,
    fontSize: 14,
    fontWeight: 500
  },
  mobileLogoutBtn: {
    color: "white",
    background: "rgba(255,255,255,0.2)",
    border: "none",
    padding: 10,
    borderRadius: 6,
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer"
  }
};

// Add media query for mobile
if (typeof window !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    @media (max-width: 768px) {
      [data-topnav-links] { display: none !important; }
      [data-topnav-mobile-btn] { display: block !important; }
    }
  `;
  document.head.appendChild(style);
}
