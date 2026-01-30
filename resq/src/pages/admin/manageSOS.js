import { useState } from "react";
import TopNav from "../../components/TopNav";

export default function ManageSOS() {
  const teams = [
    { id: 1, name: "Team A", members: 4, status: "Available" },
    { id: 2, name: "Team B", members: 5, status: "Available" },
    { id: 3, name: "Team C", members: 3, status: "Busy" }
  ];

  const [reports, setReports] = useState([
    { id: 201, type: "Flood", location: "Tambaram", status: "Pending", assignedTeam: "" },
    { id: 202, type: "Medical", location: "Chromepet", status: "Pending", assignedTeam: "" },
    { id: 203, type: "Road Block", location: "Velachery", status: "Assigned", assignedTeam: "Team A" }
  ]);

  function assignTeam(id, teamName) {
    setReports((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, assignedTeam: teamName, status: teamName ? "Assigned" : "Pending" } : r
      )
    );
  }

  const statusColor = (status) => {
    if (status === "Pending") return "#f39c12";
    if (status === "Assigned") return "#3498db";
    return "#2ecc71";
  };

  return (
    <div style={styles.page}>
      <TopNav title="Manage SOS" />

      <div style={styles.banner}>
        <h1 style={styles.bannerTitle}>SOS Management</h1>
        <p style={styles.bannerSubtitle}>Assign rescue teams to emergency reports</p>
      </div>

      <div style={styles.container}>
        {/* Teams Overview */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>👥 Available Rescue Teams</h3>
          <div style={styles.teamsGrid}>
            {teams.map((t) => (
              <div key={t.id} style={styles.teamCard}>
                <div style={styles.teamCardInner}>
                  <div style={styles.teamIcon}>🚑</div>
                  <div style={styles.teamName}>{t.name}</div>
                  <div style={styles.teamMembers}>👤 {t.members} members</div>
                  <div
                    style={{
                      ...styles.teamStatus,
                      background: t.status === "Available" ? "#2ecc71" : "#f39c12"
                    }}
                  >
                    {t.status === "Available" ? "✓ Available" : "⏳ Busy"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SOS Reports Cards */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>🚨 Emergency Reports</h3>
          <div style={styles.reportsGrid}>
            {reports.map((r) => (
              <div key={r.id} style={styles.reportCard}>
                <div style={styles.reportHeader}>
                  <div>
                    <div style={styles.reportID}>Case #{r.id}</div>
                    <div style={styles.reportType}>
                      {r.type === "Flood" && "🌊"}
                      {r.type === "Medical" && "🏥"}
                      {r.type === "Road Block" && "🚧"}
                      {" "}{r.type}
                    </div>
                  </div>
                  <span style={{ ...styles.statusBadge, background: statusColor(r.status) }}>
                    {r.status}
                  </span>
                </div>
                
                <div style={styles.reportLocation}>
                  📍 {r.location}
                </div>

                <div style={styles.assignmentSection}>
                  <label style={styles.selectLabel}>Assign Team:</label>
                  <select
                    value={r.assignedTeam}
                    onChange={(e) => assignTeam(r.id, e.target.value)}
                    style={{
                      ...styles.select,
                      borderColor: r.assignedTeam ? "#667eea" : "#ddd",
                      background: r.assignedTeam ? "#f0f2f7" : "white"
                    }}
                  >
                    <option value="">— Select Team —</option>
                    {teams.map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                {r.assignedTeam && (
                  <div style={styles.assignedTeamBox}>
                    ✓ Assigned to {r.assignedTeam}
                  </div>
                )}
              </div>
            ))}
          </div>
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
  banner: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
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
    maxWidth: 1100,
    margin: "0 auto"
  },
  section: {
    background: "white",
    padding: 24,
    borderRadius: 12,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    marginBottom: 24
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: "#333",
    margin: 0,
    marginBottom: 18
  },
  teamsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 16
  },
  teamCard: {
    background: "linear-gradient(135deg, #f0f2f7 0%, #e8ecf1 100%)",
    padding: 20,
    borderRadius: 12,
    borderLeft: "5px solid #667eea",
    textAlign: "center",
    transition: "all 0.3s",
    cursor: "pointer"
  },
  teamCardInner: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  teamIcon: {
    fontSize: 32,
    marginBottom: 12
  },
  teamName: {
    fontWeight: 800,
    color: "#333",
    fontSize: 16,
    marginBottom: 8
  },
  teamMembers: {
    fontSize: 13,
    color: "#666",
    marginBottom: 12,
    fontWeight: 600
  },
  teamStatus: {
    padding: "8px 12px",
    borderRadius: 16,
    color: "white",
    fontSize: 12,
    fontWeight: 700,
    display: "inline-block"
  },
  reportsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: 18
  },
  reportCard: {
    background: "white",
    padding: 20,
    borderRadius: 12,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    transition: "all 0.3s",
    borderTop: "4px solid #e74c3c"
  },
  reportHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
    paddingBottom: 12,
    borderBottom: "1px solid #f0f0f0"
  },
  reportID: {
    fontSize: 12,
    color: "#999",
    fontWeight: 700,
    marginBottom: 4
  },
  reportType: {
    fontSize: 15,
    fontWeight: 700,
    color: "#333"
  },
  reportLocation: {
    fontSize: 13,
    color: "#666",
    marginBottom: 16,
    padding: "10px 12px",
    background: "#f9f9f9",
    borderRadius: 8,
    fontWeight: 600
  },
  assignmentSection: {
    marginBottom: 14
  },
  selectLabel: {
    display: "block",
    fontSize: 12,
    fontWeight: 700,
    color: "#667eea",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5
  },
  assignedTeamBox: {
    padding: "10px 12px",
    background: "linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%)",
    color: "#155724",
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 700,
    textAlign: "center"
  },
  select: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 8,
    border: "2px solid #ddd",
    fontSize: 13,
    fontFamily: "inherit",
    cursor: "pointer",
    fontWeight: 600,
    transition: "all 0.3s"
  }
};
