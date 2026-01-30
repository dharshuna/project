import { useParams, useNavigate } from "react-router-dom";
import TopNav from "../../components/TopNav";

export default function HistoryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data for the case
  const caseData = {
    101: {
      id: 101,
      type: "Flood",
      location: "Tambaram",
      date: "2026-01-10",
      status: "Resolved",
      description: "Heavy rainfall caused flooding in residential area",
      timeline: [
        { time: "10:30 AM", status: "Alert Received", desc: "SOS received from citizen" },
        { time: "10:45 AM", status: "Dispatch", desc: "Rescue team dispatched" },
        { time: "11:15 AM", status: "Arrived", desc: "Team reached the location" },
        { time: "12:30 PM", status: "Resolved", desc: "All people evacuated safely" }
      ]
    },
    102: {
      id: 102,
      type: "Road Block",
      location: "Chromepet",
      date: "2026-01-18",
      status: "In Progress",
      description: "Landslide blocking main road access",
      timeline: [
        { time: "2:15 PM", status: "Alert Received", desc: "Road hazard reported" },
        { time: "2:30 PM", status: "Dispatch", desc: "Authorities notified" },
        { time: "3:00 PM", status: "In Progress", desc: "Clearance operations ongoing" }
      ]
    }
  };

  const data = caseData[id] || {
    id: id,
    type: "Unknown",
    location: "Unknown Location",
    date: "2026-01-20",
    status: "Pending",
    description: "Report details not found",
    timeline: []
  };

  const statusColors = {
    Resolved: "#2ecc71",
    "In Progress": "#f39c12",
    Pending: "#e74c3c"
  };

  return (
    <div style={styles.page}>
      <TopNav title="Report Details" />

      <div style={styles.container}>
        <button style={styles.backBtn} onClick={() => navigate("/history")}>
          ← Back
        </button>

        {/* Case Header */}
        <div style={styles.caseHeader}>
          <div style={styles.caseTitle}>
            <h2 style={styles.title}>Case #{data.id}</h2>
            <p style={styles.type}>{data.type}</p>
          </div>
          <div
            style={{
              ...styles.statusBadge,
              background: statusColors[data.status] || "#999"
            }}
          >
            {data.status}
          </div>
        </div>

        {/* Case Info Cards */}
        <div style={styles.infoGrid}>
          <div style={styles.infoCard}>
            <div style={styles.infoLabel}>📍 Location</div>
            <div style={styles.infoValue}>{data.location}</div>
          </div>
          <div style={styles.infoCard}>
            <div style={styles.infoLabel}>📅 Date</div>
            <div style={styles.infoValue}>{data.date}</div>
          </div>
          <div style={styles.infoCard}>
            <div style={styles.infoLabel}>🚨 Type</div>
            <div style={styles.infoValue}>{data.type}</div>
          </div>
        </div>

        {/* Description */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Description</h3>
          <p style={styles.description}>{data.description}</p>
        </div>

        {/* Timeline */}
        {data.timeline.length > 0 && (
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Response Timeline</h3>
            <div style={styles.timeline}>
              {data.timeline.map((event, idx) => (
                <div key={idx} style={styles.timelineItem}>
                  <div style={styles.timelineDot} />
                  <div style={styles.timelineContent}>
                    <div style={styles.timelineTime}>{event.time}</div>
                    <div style={styles.timelineStatus}>{event.status}</div>
                    <div style={styles.timelineDesc}>{event.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div style={styles.actionButtons}>
          <button style={styles.primaryBtn}>📞 Call Help Center</button>
          <button style={styles.secondaryBtn} onClick={() => navigate("/sos")}>
            🚨 Report Another Emergency
          </button>
        </div>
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
  container: {
    padding: 24,
    maxWidth: 800,
    margin: "0 auto"
  },
  backBtn: {
    background: "white",
    border: "1px solid #ddd",
    padding: "8px 14px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
    marginBottom: 20,
    transition: "all 0.2s"
  },
  caseHeader: {
    background: "white",
    padding: 20,
    borderRadius: 12,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },
  caseTitle: {
    flex: 1
  },
  title: {
    fontSize: 28,
    fontWeight: 700,
    margin: 0,
    marginBottom: 4,
    color: "#333"
  },
  type: {
    fontSize: 16,
    margin: 0,
    color: "#667eea",
    fontWeight: 600
  },
  statusBadge: {
    padding: "8px 16px",
    borderRadius: 20,
    color: "white",
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: "nowrap"
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: 12,
    marginBottom: 24
  },
  infoCard: {
    background: "white",
    padding: 16,
    borderRadius: 10,
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: 600,
    color: "#999",
    textTransform: "uppercase",
    marginBottom: 6,
    letterSpacing: 0.5
  },
  infoValue: {
    fontSize: 16,
    fontWeight: 700,
    color: "#333"
  },
  section: {
    background: "white",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: "#333",
    margin: 0,
    marginBottom: 12
  },
  description: {
    fontSize: 14,
    color: "#666",
    lineHeight: 1.6,
    margin: 0
  },
  timeline: {
    display: "flex",
    flexDirection: "column",
    gap: 16
  },
  timelineItem: {
    display: "flex",
    gap: 16
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: "50%",
    background: "#667eea",
    marginTop: 6,
    flexShrink: 0
  },
  timelineContent: {
    flex: 1,
    paddingBottom: 16,
    borderBottom: "1px solid #f0f0f0"
  },
  timelineTime: {
    fontSize: 12,
    fontWeight: 600,
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: 0.5
  },
  timelineStatus: {
    fontSize: 14,
    fontWeight: 600,
    color: "#333",
    marginTop: 4
  },
  timelineDesc: {
    fontSize: 13,
    color: "#666",
    marginTop: 4
  },
  actionButtons: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12
  },
  primaryBtn: {
    padding: "12px 16px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    transition: "transform 0.2s"
  },
  secondaryBtn: {
    padding: "12px 16px",
    background: "#f0f0f0",
    color: "#333",
    border: "none",
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s"
  }
};
