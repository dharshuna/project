import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("citizen");
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validateForm() {
    const newErrors = {};
    if (!form.email) newErrors.email = "Email is required";
    if (!form.password) newErrors.password = "Password is required";
    if (mode === "signup" && !form.name) newErrors.name = "Name is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleAuth(e) {
    e.preventDefault();
    if (!validateForm()) return;

    if (mode === "login") {
      if (role === "citizen") navigate("/home");
      else if (role === "admin") navigate("/admin");
      else navigate("/rescue");
    } else {
      setForm({ email: "", password: "", name: "" });
      setMode("login");
      alert("✅ Account created! Please log in.");
    }
  }

  return (
    <div style={styles.outer}>
      <div style={styles.leftPanel}>
        <div style={styles.leftContent}>
          <div style={styles.brandLogo}>🌊</div>
          <h2 style={styles.brandTitle}>RESQ</h2>
          <p style={styles.brandSubtitle}>Emergency Response & Rescue System</p>
          <div style={styles.features}>
            <p>✓ Real-time disaster alerts</p>
            <p>✓ Find nearby shelters</p>
            <p>✓ Emergency SOS support</p>
            <p>✓ Rescue coordination</p>
          </div>
        </div>
      </div>

      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.tabRow}>
            <button
              style={mode === "login" ? styles.activeTab : styles.tab}
              onClick={() => {
                setMode("login");
                setErrors({});
              }}
            >
              Login
            </button>
            <button
              style={mode === "signup" ? styles.activeTab : styles.tab}
              onClick={() => {
                setMode("signup");
                setErrors({});
              }}
            >
              Sign Up
            </button>
          </div>
        </div>

        <form onSubmit={handleAuth} style={styles.form}>
          {mode === "signup" && (
            <div style={styles.formGroup}>
              <label style={styles.label}>Full Name</label>
              <input
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                style={{ ...styles.input, borderColor: errors.name ? "#e53935" : "#ddd" }}
              />
              {errors.name && <span style={styles.error}>{errors.name}</span>}
            </div>
          )}

          <div style={styles.formGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              name="email"
              type="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={handleChange}
              style={{ ...styles.input, borderColor: errors.email ? "#e53935" : "#ddd" }}
            />
            {errors.email && <span style={styles.error}>{errors.email}</span>}
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              name="password"
              placeholder="Enter password"
              type="password"
              value={form.password}
              onChange={handleChange}
              style={{ ...styles.input, borderColor: errors.password ? "#e53935" : "#ddd" }}
            />
            {errors.password && <span style={styles.error}>{errors.password}</span>}
          </div>

          {mode === "login" && (
            <div style={styles.roleContainer}>
              <label style={styles.roleLabel}>Login as:</label>
              <div style={styles.roleGrid}>
                <label style={styles.roleOption}>
                  <input
                    type="radio"
                    checked={role === "citizen"}
                    onChange={() => setRole("citizen")}
                  />
                  <span>👤 Citizen</span>
                </label>
                <label style={styles.roleOption}>
                  <input
                    type="radio"
                    checked={role === "admin"}
                    onChange={() => setRole("admin")}
                  />
                  <span>👮 Authority</span>
                </label>
                <label style={styles.roleOption}>
                  <input
                    type="radio"
                    checked={role === "rescue"}
                    onChange={() => setRole("rescue")}
                  />
                  <span>🚑 Rescue</span>
                </label>
              </div>
            </div>
          )}

          <button type="submit" style={styles.primary}>
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <div style={styles.footer}>By continuing, you agree to RESQ's Terms of Service.</div>
      </div>
    </div>
  );
}

const styles = {
  outer: {
    minHeight: "100vh",
    display: "flex",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    background: "#f5f5f5"
  },
  leftPanel: {
    flex: 1,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    padding: 40
  },
  leftContent: {
    textAlign: "center"
  },
  brandLogo: {
    fontSize: 80,
    marginBottom: 20
  },
  brandTitle: {
    fontSize: 48,
    margin: 0,
    fontWeight: 700,
    marginBottom: 10
  },
  brandSubtitle: {
    fontSize: 16,
    opacity: 0.95,
    marginBottom: 40,
    fontWeight: 300
  },
  features: {
    textAlign: "left",
    opacity: 0.9,
    fontSize: 14,
    lineHeight: "1.8"
  },
  card: {
    flex: 1,
    padding: 40,
    background: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    maxWidth: 450
  },
  header: {
    marginBottom: 30
  },
  tabRow: {
    display: "flex",
    gap: 8,
    borderBottom: "2px solid #f0f0f0",
    paddingBottom: 16
  },
  tab: {
    flex: 1,
    padding: "10px 0",
    borderRadius: 0,
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 500,
    color: "#999",
    borderBottom: "2px solid transparent"
  },
  activeTab: {
    flex: 1,
    padding: "10px 0",
    borderRadius: 0,
    background: "transparent",
    color: "#667eea",
    border: "none",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
    borderBottom: "3px solid #667eea"
  },
  form: {
    display: "flex",
    flexDirection: "column"
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    marginBottom: 16
  },
  label: {
    fontSize: 12,
    fontWeight: 600,
    color: "#333",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5
  },
  input: {
    padding: "12px 14px",
    borderRadius: 8,
    border: "1px solid #ddd",
    fontSize: 14,
    fontFamily: "inherit",
    transition: "border-color 0.2s"
  },
  error: {
    color: "#e53935",
    fontSize: 12,
    marginTop: 4
  },
  roleContainer: {
    marginBottom: 24
  },
  roleLabel: {
    fontSize: 12,
    fontWeight: 600,
    color: "#333",
    marginBottom: 10,
    display: "block",
    textTransform: "uppercase",
    letterSpacing: 0.5
  },
  roleGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 10
  },
  roleOption: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #ddd",
    cursor: "pointer",
    fontSize: 13,
    transition: "all 0.2s"
  },
  primary: {
    padding: "12px 16px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
    transition: "transform 0.2s",
    marginTop: 8
  },
  footer: {
    marginTop: 20,
    fontSize: 12,
    color: "#999",
    textAlign: "center"
  }
};
