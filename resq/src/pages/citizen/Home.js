import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import TopNav from "../../components/TopNav";

export default function Home() {
  const navigate = useNavigate();
  const [weather, setWeather] = useState(null);
  const [bubbles, setBubbles] = useState([]);

  useEffect(() => {
    const API_KEY = "abd4eaca399ce0269a7db65b32ac455f";

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=Chennai&units=metric&appid=${API_KEY}`
    )
      .then(res => res.json())
      .then(data => {
        setWeather({
          temp: data.main.temp + "°C",
          status: data.weather[0].main
        });
      });
  }, []);

  // Generate floating bubbles for water animation
  useEffect(() => {
    const interval = setInterval(() => {
      const newBubble = {
        id: Math.random(),
        left: Math.random() * 100,
        delay: Math.random() * 0.5
      };
      setBubbles(prev => [...prev, newBubble]);

      setTimeout(() => {
        setBubbles(prev => prev.filter(b => b.id !== newBubble.id));
      }, 2500);
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.page}>
      <TopNav title="Dashboard" />

      {/* Hero Banner with Water Animation */}
      <div style={styles.banner}>
        <div style={styles.waterWaveContainer}>
          {bubbles.map(bubble => (
            <div
              key={bubble.id}
              style={{
                ...styles.bubble,
                left: `${bubble.left}%`,
                animation: `bubbleRise 2s ease-out forwards`,
                animationDelay: `${bubble.delay}s`
              }}
            />
          ))}
          <svg
            style={styles.waveSvg}
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: "rgba(255,255,255,0.3)", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "rgba(102, 126, 234, 0.1)", stopOpacity: 1 }} />
              </linearGradient>
            </defs>
            <path
              d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
              fill="url(#waveGradient)"
              style={{
                animation: "waterWave 4s ease-in-out infinite",
                transformOrigin: "center"
              }}
            />
            <path
              d="M0,60 Q300,20 600,60 T1200,60 L1200,120 L0,120 Z"
              fill="rgba(255, 255, 255, 0.1)"
              style={{
                animation: "waterWave 5s ease-in-out infinite reverse",
                transformOrigin: "center"
              }}
            />
          </svg>
        </div>
        <div style={styles.bannerContent}>
          <h1 style={styles.bannerTitle}>Stay Safe, Stay Informed</h1>
          <p style={styles.bannerSubtitle}>Real-time disaster alerts and emergency support</p>
        </div>
      </div>

      <div style={styles.container}>
        {/* Weather Status Cards */}
        <div style={styles.sectionHeader}>
          <h2>Current Conditions</h2>
        </div>

        {weather && (
          <div style={styles.grid}>
            <InfoCard
              title="🌡 Temperature"
              value={weather.temp}
              icon="🌡️"
              color="#f39c12"
              gradient="linear-gradient(135deg, #f39c12 0%, #e67e22 100%)"
            />
            <InfoCard
              title="🌦 Condition"
              value={weather.status}
              icon="⛈️"
              color="#3498db"
              gradient="linear-gradient(135deg, #3498db 0%, #2980b9 100%)"
            />
            <InfoCard
              title="📍 City"
              value="Chennai"
              icon="🏙️"
              color="#2ecc71"
              gradient="linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)"
            />
          </div>
        )}

        {/* Alert Banner */}
        <div style={styles.alertBanner}>
          <div style={styles.alertIcon}>⚠️</div>
          <div>
            <div style={styles.alertTitle}>Weather Alert Active</div>
            <p style={styles.alertText}>
              Heavy rainfall expected in low-lying areas. Avoid travel and stay indoors. Emergency services are on alert.
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={styles.sectionHeader}>
          <h2>Quick Actions</h2>
        </div>

        <div style={styles.actionsGrid}>
          <ActionBtn
            label="📍 View Map"
            description="Locate shelters and incidents"
            onClick={() => navigate("/map")}
            color="#667eea"
          />
          <ActionBtn
            label="🏢 Find Shelters"
            description="Find nearby safe shelters"
            onClick={() => navigate("/shelters")}
            color="#764ba2"
          />
          <ActionBtn
            label="📋 History"
            description="View past reports"
            onClick={() => navigate("/history")}
            color="#00a8cc"
          />
          <ActionBtn
            label="👤 Profile"
            description="Manage your details"
            onClick={() => navigate("/profile")}
            color="#00d4aa"
          />
        </div>

        {/* Emergency SOS Section */}
        <div style={styles.sosSection}>
          <h3 style={styles.sosTitle}>Need Help?</h3>
          <p style={styles.sosText}>Press SOS button for emergency assistance</p>
          <button style={styles.sosButton} onClick={() => navigate("/sos")}>
            🚨 EMERGENCY SOS
          </button>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ title, value, icon, color, gradient }) {
  return (
    <div
      style={{
        ...styles.card,
        background: "white",
        borderTop: `4px solid ${color}`,
        overflow: "hidden",
        position: "relative"
      }}
    >
      <div style={{ ...styles.cardIconBg, background: gradient }}>
        <div style={styles.cardIcon}>{icon}</div>
      </div>
      <div style={styles.cardLabel}>{title}</div>
      <div style={styles.cardValue}>{value}</div>
    </div>
  );
}

function ActionBtn({ label, description, onClick, color }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      style={{
        ...styles.actionBtn,
        borderTop: `4px solid ${color}`,
        background: isHovered ? "linear-gradient(135deg, #f8f9fb 0%, #f0f2f7 100%)" : "white",
        boxShadow: isHovered ? `0 8px 24px ${color}33` : "0 4px 12px rgba(0,0,0,0.08)"
      }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={styles.actionBtnLabel}>{label}</div>
      <div style={styles.actionBtnDesc}>{description}</div>
    </button>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  banner: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    padding: "60px 40px 20px",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
    boxShadow: "0 8px 24px rgba(102, 126, 234, 0.2)"
  },
  waterWaveContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    overflow: "hidden"
  },
  waveSvg: {
    width: "100%",
    height: "100%",
    display: "block"
  },
  bubble: {
    position: "absolute",
    width: 10,
    height: 10,
    background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(102, 126, 234, 0.2))",
    borderRadius: "50%",
    bottom: 20,
    opacity: 0.7,
    boxShadow: "inset -1px -1px 3px rgba(0,0,0,0.1)"
  },
  bannerContent: {
    position: "relative",
    zIndex: 10
  },
  bannerTitle: {
    fontSize: 42,
    margin: 0,
    marginBottom: 12,
    fontWeight: 800,
    textShadow: "0 2px 4px rgba(0,0,0,0.1)"
  },
  bannerSubtitle: {
    fontSize: 16,
    margin: 0,
    opacity: 0.95,
    fontWeight: 300,
    letterSpacing: 0.3
  },
  container: {
    padding: "32px 24px",
    maxWidth: 1200,
    margin: "0 auto"
  },
  sectionHeader: {
    marginBottom: 24,
    paddingTop: 12
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 18,
    marginBottom: 32
  },
  card: {
    background: "white",
    padding: 20,
    borderRadius: 12,
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
    cursor: "default",
    overflow: "hidden"
  },
  cardIconBg: {
    padding: "12px 0",
    textAlign: "center",
    marginBottom: 12,
    borderRadius: "8px"
  },
  cardIcon: {
    fontSize: 28,
    lineHeight: 1
  },
  cardLabel: {
    fontSize: 11,
    color: "#667eea",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8
  },
  cardValue: {
    fontSize: 22,
    fontWeight: 800,
    color: "#333",
    lineHeight: 1.2
  },
  alertBanner: {
    background: "linear-gradient(135deg, #fff8e1 0%, #ffe0b2 100%)",
    border: "1px solid #ffc107",
    borderRadius: 14,
    padding: 24,
    display: "flex",
    gap: 18,
    marginBottom: 32,
    borderLeft: "5px solid #ffc107",
    boxShadow: "0 4px 12px rgba(255, 193, 7, 0.15)"
  },
  alertIcon: {
    fontSize: 32,
    flexShrink: 0,
    lineHeight: 1
  },
  alertTitle: {
    fontWeight: 700,
    color: "#333",
    marginBottom: 6,
    fontSize: 15
  },
  alertText: {
    color: "#666",
    margin: 0,
    fontSize: 13,
    lineHeight: 1.6
  },
  actionsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 18,
    marginBottom: 32
  },
  actionBtn: {
    background: "white",
    border: "none",
    borderRadius: 14,
    padding: "24px 20px",
    textAlign: "left",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)"
  },
  actionBtnLabel: {
    fontWeight: 700,
    color: "#333",
    fontSize: 15,
    marginBottom: 6
  },
  actionBtnDesc: {
    fontSize: 12,
    color: "#999",
    lineHeight: 1.4
  },
  sosSection: {
    background: "linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)",
    color: "white",
    padding: 40,
    borderRadius: 18,
    textAlign: "center",
    boxShadow: "0 12px 32px rgba(231, 76, 60, 0.25)",
    position: "relative",
    overflow: "hidden"
  },
  sosTitle: {
    fontSize: 26,
    margin: 0,
    marginBottom: 10,
    fontWeight: 800
  },
  sosText: {
    fontSize: 14,
    margin: 0,
    marginBottom: 20,
    opacity: 0.95,
    fontWeight: 300
  },
  sosButton: {
    background: "white",
    color: "#e74c3c",
    border: "none",
    padding: "16px 36px",
    borderRadius: 10,
    fontSize: 16,
    fontWeight: 800,
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
    letterSpacing: 1.2,
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  }
};
