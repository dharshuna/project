import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TopNav from "../../components/TopNav";

export default function SOS() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("quick"); // "quick" or "detailed"
  const [location, setLocation] = useState("Getting location...");
  const [form, setForm] = useState({ name: "", location: "", message: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  // Get user's current location on component mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
          setForm((prev) => ({ ...prev, location: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}` }));
        },
        (error) => {
          setLocation("Location access denied - using manual entry");
        }
      );
    }
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleQuickSOS() {
    setSubmitted(true);
    setTimeout(() => {
      navigate("/home");
    }, 2000);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      navigate("/home");
    }, 2000);
  }

  if (submitted) {
    return (
      <div style={styles.successContainer}>
        <div style={styles.successContent}>
          <div style={styles.successIcon}>✓</div>
          <h2 style={styles.successTitle}>🚨 SOS SENT!</h2>
          <p style={styles.successText}>Emergency responders have been notified and are on the way to your location.</p>
          <div style={styles.coordinates}>
            <strong>Your Location:</strong> {form.location}
          </div>
          <p style={styles.successTime}>Redirecting to home...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <TopNav title="Emergency SOS" />

      <div style={styles.banner}>
        <h1 style={styles.bannerTitle}>🚨 Emergency Assistance</h1>
        <p style={styles.bannerSubtitle}>Quick response system for critical situations</p>
      </div>

      <div style={styles.container}>
        {/* Mode Selector */}
        <div style={styles.modeSelector}>
          <button
            style={{
              ...styles.modeBtn,
              background: mode === "quick" ? "linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)" : "#f0f0f0",
              color: mode === "quick" ? "white" : "#666"
            }}
            onClick={() => setMode("quick")}
          >
            <div style={styles.modeBtnIcon}>⚡</div>
            <div style={styles.modeBtnLabel}>Quick SOS</div>
            <div style={styles.modeBtnDesc}>One-click emergency alert</div>
          </button>

          <button
            style={{
              ...styles.modeBtn,
              background: mode === "detailed" ? "linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)" : "#f0f0f0",
              color: mode === "detailed" ? "white" : "#666"
            }}
            onClick={() => setMode("detailed")}
          >
            <div style={styles.modeBtnIcon}>📋</div>
            <div style={styles.modeBtnLabel}>Detailed Report</div>
            <div style={styles.modeBtnDesc}>Provide full information</div>
          </button>
        </div>

        {mode === "quick" ? (
          // QUICK SOS MODE
          <div style={styles.quickSOSCard}>
            <div style={styles.quickSOSHeader}>
              <h2 style={styles.quickSOSTitle}>Quick Emergency Alert</h2>
              <p style={styles.quickSOSDesc}>
                Your exact location will be sent immediately to emergency responders.
              </p>
            </div>

            <div style={styles.locationDisplay}>
              <div style={styles.locationIcon}>📍</div>
              <div style={styles.locationContent}>
                <div style={styles.locationLabel}>Current Location</div>
                <div style={styles.locationValue}>{location}</div>
              </div>
            </div>

            <div style={styles.warningBox}>
              <div style={styles.warningIcon}>⚠️</div>
              <div>
                <div style={styles.warningTitle}>Emergency Response Activated</div>
                <p style={styles.warningText}>
                  Clicking the button below will immediately alert emergency services. Your location will be shared with authorities.
                </p>
              </div>
            </div>

            <div style={styles.quickSOSActions}>
              <button style={styles.quickSOSBtn} onClick={handleQuickSOS}>
                🚨 SEND EMERGENCY ALERT
              </button>
              <button style={styles.cancelBtn} onClick={() => navigate("/home")}>
                Cancel
              </button>
            </div>

            <div style={styles.hotlineInfo}>
              <h4 style={styles.hotlineTitle}>Or Call Directly</h4>
              <div style={styles.hotlineGrid}>
                <div style={styles.hotlineItem}>
                  <div style={styles.hotlineNumber}>100</div>
                  <div style={styles.hotlineLabel}>Police</div>
                </div>
                <div style={styles.hotlineItem}>
                  <div style={styles.hotlineNumber}>102</div>
                  <div style={styles.hotlineLabel}>Ambulance</div>
                </div>
                <div style={styles.hotlineItem}>
                  <div style={styles.hotlineNumber}>101</div>
                  <div style={styles.hotlineLabel}>Fire</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // DETAILED FORM MODE
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Your Name</label>
              <input
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Phone Number</label>
              <input
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={form.phone}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Current Location</label>
              <input
                name="location"
                placeholder="Your location"
                value={form.location}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Emergency Details</label>
              <textarea
                name="message"
                placeholder="Describe the emergency situation..."
                value={form.message}
                onChange={handleChange}
                required
                style={styles.textarea}
              />
            </div>

            <div style={styles.buttonGroup}>
              <button type="submit" style={styles.submitBtn}>
                📱 Send Detailed Report
              </button>
              <button
                type="button"
                style={styles.cancelBtn}
                onClick={() => navigate("/home")}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  banner: {
    background: "linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)",
    color: "white",
    padding: 32,
    textAlign: "center"
  },
  bannerTitle: {
    fontSize: 32,
    margin: 0,
    marginBottom: 10,
    fontWeight: 700
  },
  bannerSubtitle: {
    fontSize: 16,
    margin: 0,
    opacity: 0.95,
    fontWeight: 300
  },
  container: {
    padding: 24,
    maxWidth: 700,
    margin: "0 auto"
  },
  modeSelector: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
    marginBottom: 28
  },
  modeBtn: {
    padding: 20,
    border: "none",
    borderRadius: 12,
    cursor: "pointer",
    transition: "all 0.3s",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8
  },
  modeBtnIcon: {
    fontSize: 32
  },
  modeBtnLabel: {
    fontWeight: 700,
    fontSize: 14
  },
  modeBtnDesc: {
    fontSize: 11,
    opacity: 0.8
  },
  quickSOSCard: {
    background: "white",
    padding: 28,
    borderRadius: 12,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },
  quickSOSHeader: {
    marginBottom: 24,
    paddingBottom: 16,
    borderBottom: "2px solid #f0f0f0"
  },
  quickSOSTitle: {
    fontSize: 22,
    fontWeight: 700,
    color: "#333",
    margin: 0,
    marginBottom: 8
  },
  quickSOSDesc: {
    fontSize: 14,
    color: "#666",
    margin: 0
  },
  locationDisplay: {
    background: "#f9f9f9",
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
    display: "flex",
    gap: 12,
    alignItems: "center",
    border: "2px solid #667eea"
  },
  locationIcon: {
    fontSize: 32
  },
  locationContent: {
    flex: 1
  },
  locationLabel: {
    fontSize: 12,
    color: "#999",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 4
  },
  locationValue: {
    fontSize: 16,
    fontWeight: 700,
    color: "#333",
    fontFamily: "monospace"
  },
  warningBox: {
    background: "#fff3cd",
    border: "2px solid #ffc107",
    borderRadius: 10,
    padding: 16,
    marginBottom: 24,
    display: "flex",
    gap: 12
  },
  warningIcon: {
    fontSize: 24,
    flexShrink: 0
  },
  warningTitle: {
    fontWeight: 700,
    color: "#333",
    marginBottom: 4
  },
  warningText: {
    fontSize: 13,
    color: "#666",
    margin: 0,
    lineHeight: 1.5
  },
  quickSOSActions: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    marginBottom: 24
  },
  quickSOSBtn: {
    padding: "16px 20px",
    background: "linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 16,
    fontWeight: 700,
    transition: "transform 0.2s",
    letterSpacing: 1,
    boxShadow: "0 6px 20px rgba(231, 76, 60, 0.3)"
  },
  cancelBtn: {
    padding: "12px 16px",
    background: "#f0f0f0",
    color: "#333",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
    transition: "all 0.2s"
  },
  hotlineInfo: {
    background: "#f9f9f9",
    padding: 16,
    borderRadius: 10,
    borderLeft: "4px solid #3498db"
  },
  hotlineTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: "#333",
    margin: 0,
    marginBottom: 12
  },
  hotlineGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 12
  },
  hotlineItem: {
    textAlign: "center"
  },
  hotlineNumber: {
    fontSize: 20,
    fontWeight: 700,
    color: "#3498db",
    marginBottom: 4
  },
  hotlineLabel: {
    fontSize: 11,
    color: "#999",
    fontWeight: 600
  },
  form: {
    background: "white",
    padding: 28,
    borderRadius: 12,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    marginBottom: 24
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    marginBottom: 20
  },
  label: {
    fontSize: 12,
    fontWeight: 600,
    color: "#333",
    marginBottom: 8,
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
  textarea: {
    padding: "12px 14px",
    borderRadius: 8,
    border: "1px solid #ddd",
    fontSize: 14,
    fontFamily: "inherit",
    minHeight: 120,
    resize: "vertical",
    transition: "border-color 0.2s"
  },
  buttonGroup: {
    display: "flex",
    gap: 12,
    marginTop: 24
  },
  submitBtn: {
    flex: 1,
    padding: "14px 20px",
    background: "linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 15,
    fontWeight: 600,
    transition: "transform 0.2s"
  },
  successContainer: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)"
  },
  successContent: {
    textAlign: "center",
    color: "white"
  },
  successIcon: {
    fontSize: 80,
    fontWeight: "bold",
    marginBottom: 20,
    animation: "scaleIn 0.5s ease-out"
  },
  successTitle: {
    fontSize: 32,
    margin: 0,
    marginBottom: 10,
    fontWeight: 700
  },
  successText: {
    fontSize: 16,
    margin: 0,
    marginBottom: 20,
    opacity: 0.95
  },
  coordinates: {
    fontSize: 13,
    margin: "0 0 16px 0",
    background: "rgba(0,0,0,0.2)",
    padding: 12,
    borderRadius: 8,
    fontFamily: "monospace"
  },
  successTime: {
    fontSize: 14,
    margin: 0,
    opacity: 0.8
  }
};

