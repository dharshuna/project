import TopNav from "../../components/TopNav";

export default function Dashboard() {
  const teamStats = [
    { name: "Team Alpha", status: "On Mission", location: "Tambaram", members: 4 },
    { name: "Team Beta", status: "Available", location: "Base", members: 5 },
    { name: "Team Gamma", status: "Standby", location: "Base", members: 3 }
  ];

  const assignments = [
    { id: 1, type: "Flood", location: "Tambaram", priority: "High", assigned: "Team Alpha" },
    { id: 2, type: "Medical", location: "Chromepet", priority: "Critical", assigned: "Team Beta" },
    { id: 3, type: "Road Block", location: "Velachery", priority: "Medium", assigned: "Unassigned" }
  ];

  const getPriorityColor = (priority) => {
    if (priority === "Critical") return "#e74c3c";
    if (priority === "High") return "#f39c12";
    return "#3498db";
  };

  const getStatusColor = (status) => {
    if (status === "On Mission") return "#3498db";
    if (status === "Available") return "#2ecc71";
    return "#f39c12";
  };

  return (
    <div style={styles.page}>
      <TopNav title="Rescue Operations" />

      <div style={styles.banner}>
        <h1 style={styles.bannerTitle}>🚑 Rescue Operations Center</h1>
        <p style={styles.bannerSubtitle}>Coordinate emergency response teams</p>
      </div>

      <div style={styles.container}>
        {/* Overview Stats */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>🚑</div>
            <div style={styles.statLabel}>Teams</div>
            <div style={styles.statValue}>3</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>🎯</div>
            <div style={styles.statLabel}>Active Missions</div>
            <div style={styles.statValue}>2</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>⚠️</div>
            <div style={styles.statLabel}>Critical</div>
            <div style={styles.statValue}>1</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>✅</div>
            <div style={styles.statLabel}>Resolved</div>
            <div style={styles.statValue}>15</div>
          </div>
        </div>

        {/* Team Status */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Team Status</h3>
          <div style={styles.teamsList}>
            {teamStats.map((t) => (
              <div key={t.name} style={styles.teamCard}>
                <div style={styles.teamHeader}>
                  <div>
                    <div style={styles.teamName}>{t.name}</div>
                    <div style={styles.teamMembers}>{t.members} members</div>
                  </div>
                  <div
                    style={{
                      ...styles.teamStatusBadge,
                      background: getStatusColor(t.status)
                    }}
                  >
                    ● {t.status}
                  </div>
                </div>
                <div style={styles.teamLocation}>📍 {t.location}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Assignments */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Assignment Queue</h3>
          <div style={styles.assignmentsList}>
            {assignments.map((a) => (
              <div key={a.id} style={styles.assignmentCard}>
                <div style={styles.assignmentLeft}>
                  <div style={styles.assignmentType}>{a.type}</div>
                  <div style={styles.assignmentLocation}>📍 {a.location}</div>
                </div>
                <div style={styles.assignmentCenter}>
                  <span
                    style={{
                      ...styles.priorityBadge,
                      background: getPriorityColor(a.priority)
                    }}
                  >
                    {a.priority}
                  </span>
                </div>
                <div style={styles.assignmentRight}>
                  <div style={styles.assignmentTeam}>{a.assigned}</div>
                </div>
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
    maxWidth: 1100,
    margin: "0 auto"
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 16,
    marginBottom: 28
  },
  statCard: {
    background: "white",
    padding: 20,
    borderRadius: 12,
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 10
  },
  statLabel: {
    fontSize: 12,
    color: "#999",
    textTransform: "uppercase",
    fontWeight: 600,
    letterSpacing: 0.5,
    marginBottom: 6
  },
  statValue: {
    fontSize: 28,
    fontWeight: 700,
    color: "#333"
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
    marginBottom: 16
  },
  teamsList: {
    display: "grid",
    gap: 12
  },
  teamCard: {
    background: "#f9f9f9",
    padding: 16,
    borderRadius: 10,
    borderLeft: "4px solid #667eea"
  },
  teamHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8
  },
  teamName: {
    fontWeight: 700,
    color: "#333",
    fontSize: 14,
    marginBottom: 2
  },
  teamMembers: {
    fontSize: 12,
    color: "#999"
  },
  teamStatusBadge: {
    padding: "4px 10px",
    borderRadius: 12,
    color: "white",
    fontSize: 11,
    fontWeight: 600
  },
  teamLocation: {
    fontSize: 12,
    color: "#999"
  },
  assignmentsList: {
    display: "grid",
    gap: 12
  },
  assignmentCard: {
    background: "#f9f9f9",
    padding: 14,
    borderRadius: 10,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderLeft: "4px solid #3498db"
  },
  assignmentLeft: {
    flex: 1
  },
  assignmentType: {
    fontWeight: 700,
    color: "#333",
    fontSize: 14,
    marginBottom: 4
  },
  assignmentLocation: {
    fontSize: 12,
    color: "#999"
  },
  assignmentCenter: {
    flex: 0,
    marginLeft: 12
  },
  priorityBadge: {
    padding: "4px 10px",
    borderRadius: 12,
    color: "white",
    fontSize: 11,
    fontWeight: 600,
    display: "inline-block"
  },
  assignmentRight: {
    flex: 0.3,
    textAlign: "right"
  },
  assignmentTeam: {
    fontSize: 12,
    fontWeight: 600,
    color: "#333"
  }
};
