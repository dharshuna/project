import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate("/login");
    }, 2500);
  }, [navigate]);

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <div style={styles.logo}>🌊</div>
        <h1 style={styles.title}>RESQ</h1>
        <p style={styles.subtitle}>Disaster Response & Rescue</p>
        <div style={styles.loaderContainer}>
          <div style={styles.loader}></div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    overflow: "hidden"
  },
  content: {
    textAlign: "center",
    animation: "fadeIn 0.8s ease-in"
  },
  logo: {
    fontSize: 80,
    marginBottom: 20,
    animation: "bounce 2s ease-in-out infinite"
  },
  title: {
    fontSize: 60,
    margin: 0,
    fontWeight: 700,
    letterSpacing: 3,
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    opacity: 0.9,
    fontWeight: 300,
    letterSpacing: 1
  },
  loaderContainer: {
    display: "flex",
    justifyContent: "center",
    marginTop: 20
  },
  loader: {
    width: 40,
    height: 40,
    border: "3px solid rgba(255,255,255,0.3)",
    borderTop: "3px solid white",
    borderRadius: "50%",
    animation: "spin 1s linear infinite"
  }
};

const keyframes = `
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = keyframes;
  document.head.appendChild(style);
}




