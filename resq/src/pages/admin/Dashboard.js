import { useNavigate } from "react-router-dom";
import { useState } from "react";
import TopNav from "../../components/TopNav";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const navigate = useNavigate();
  const [showTeamsModal, setShowTeamsModal] = useState(false);

  const stats = [
    { title: "Active Alerts", value: 3, color: "#e74c3c", icon: "🚨", trend: "+2" },
    { title: "Open Incidents", value: 7, color: "#f39c12", icon: "⚠️", trend: "-1" },
    { title: "Available Shelters", value: 12, color: "#2ecc71", icon: "🏢", trend: "→" },
    { title: "Rescue Teams", value: 5, color: "#3498db", icon: "🚑", trend: "All active" }
  ];

  const teams = [
    { id: 1, name: "Team A (North)", leader: "Raj Kumar", phone: "+91-9876543210", members: 4, status: "Available" },
    { id: 2, name: "Team B (South)", leader: "Priya Singh", phone: "+91-9876543211", members: 5, status: "Available" },
    { id: 3, name: "Team C (East)", leader: "Arjun Patel", phone: "+91-9876543212", members: 3, status: "Busy" },
    { id: 4, name: "Team D (West)", leader: "Neha Sharma", phone: "+91-9876543213", members: 4, status: "Available" },
    { id: 5, name: "Medical Team", leader: "Dr. Arun", phone: "+91-9876543214", members: 6, status: "Available" }
  ];

  const recentAlerts = [
    { id: 101, type: "🌊 Flood", location: "Tambaram", status: "Active", time: "10 mins ago" },
    { id: 102, type: "🚧 Road Block", location: "Chromepet", status: "Active", time: "25 mins ago" },
    { id: 103, type: "🏥 Medical", location: "Velachery", status: "Responded", time: "1 hour ago" }
  ];

  const chartData = [
    { name: "Flood", value: 6, fill: "#3498db" },
    { name: "Medical", value: 4, fill: "#e74c3c" },
    { name: "Accident", value: 3, fill: "#f39c12" },
    { name: "Fire", value: 2, fill: "#e67e22" }
  ];

  return (
    <div style={styles.page}>
      <TopNav title="Authority Dashboard" />

      <div style={styles.banner}>
        <h1 style={styles.bannerTitle}>Control Center</h1>
        <p style={styles.bannerSubtitle}>Real-time disaster management system</p>
      </div>

      <div style={styles.container}>
        {/* Stats Grid */}
        <div style={styles.statsGrid}>
          {stats.map((s, i) => (
            <div key={i} style={{ ...styles.statCard, borderTopColor: s.color }}>
              <div style={styles.statIcon}>{s.icon}</div>
              <div style={styles.statTitle}>{s.title}</div>
              <div style={styles.statValue}>{s.value}</div>
              <div style={styles.statTrend}>{s.trend}</div>
            </div>
          ))}
        </div>

        {/* Chart Section */}
        <div style={styles.chartSection}>
          <h3 style={styles.sectionTitle}>Incident Distribution (24h)</h3>
          <div style={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{
                    background: "white",
                    border: "1px solid #ddd",
                    borderRadius: 8
                  }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={styles.actionsSection}>
          <h3 style={styles.sectionTitle}>Quick Actions</h3>
          <div style={styles.actionGrid}>
            <button style={styles.actionBtn} onClick={() => navigate("/admin/map")}>
              🗺️ Incident Map
            </button>
            <button style={styles.actionBtn} onClick={() => navigate("/admin/managesos")}>
              🚨 Manage SOS
            </button>
            <button style={styles.actionBtn} onClick={() => navigate("/admin/shelters")}>
              🏢 Manage Shelters
            </button>
            <button style={styles.actionBtn} onClick={() => setShowTeamsModal(true)}>
              📞 Contact Teams
            </button>
          </div>
        </div>

        {/* Recent Alerts */}
        <div style={styles.alertsSection}>
          <h3 style={styles.sectionTitle}>Active Alerts</h3>
          <div style={styles.alertsList}>
            {recentAlerts.map((a) => (
              <div key={a.id} style={styles.alertItem}>
                <div style={styles.alertHeader}>
                  <div>
                    <div style={styles.alertType}>{a.type}</div>
                    <div style={styles.alertLocation}>📍 {a.location}</div>
                  </div>
                  <span style={{ ...styles.alertStatus, background: a.status === "Active" ? "#e74c3c" : "#2ecc71" }}>
                    {a.status}
                  </span>
                </div>
                <div style={styles.alertTime}>{a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Teams Modal */}
      {showTeamsModal && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <button
              style={styles.closeBtn}
              onClick={() => setShowTeamsModal(false)}
            >
              ✕
            </button>
            <h2 style={styles.modalTitle}>📞 Contact Rescue Teams</h2>
            
            <div style={styles.teamsListModal}>
              {teams.map((t) => (
                <div key={t.id} style={styles.teamContactCard}>
                  <div style={styles.teamContactHeader}>
                    <div>
                      <div style={styles.teamContactName}>{t.name}</div>
                      <div style={styles.teamContactLeader}>👤 {t.leader}</div>
                    </div>
                    <span style={{...styles.teamStatusBadge, background: t.status === "Available" ? "#2ecc71" : "#f39c12"}}>
                      {t.status}
                    </span>
                  </div>
                  <div style={styles.teamContactInfo}>
                    <span>👥 {t.members} members</span>
                  </div>
                  <button
                    style={styles.callTeamBtn}
                    onClick={() => alert(`Calling ${t.name}...`)}
                  >
                    📞 {t.phone}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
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
    maxWidth: 1200,
    margin: "0 auto"
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16,
    marginBottom: 28
  },
  statCard: {
    background: "white",
    padding: 20,
    borderRadius: 12,
    borderTop: "4px solid #667eea",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 10
  },
  statTitle: {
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
    color: "#333",
    marginBottom: 4
  },
  statTrend: {
    fontSize: 12,
    color: "#667eea",
    fontWeight: 600
  },
  chartSection: {
    background: "white",
    padding: 24,
    borderRadius: 12,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    marginBottom: 28
  },
  chartContainer: {
    width: "100%",
    height: 300
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: "#333",
    margin: 0,
    marginBottom: 16
  },
  actionsSection: {
    marginBottom: 28
  },
  actionGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 12
  },
  actionBtn: {
    padding: "14px 16px",
    background: "white",
    border: "1px solid #e0e0e0",
    borderRadius: 12,
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 14,
    transition: "all 0.2s",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
  },
  alertsSection: {
    background: "white",
    padding: 24,
    borderRadius: 12,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },
  alertsList: {
    display: "grid",
    gap: 12
  },
  alertItem: {
    padding: 16,
    background: "#f9f9f9",
    borderLeft: "4px solid #e74c3c",
    borderRadius: 8
  },
  alertHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8
  },
  alertType: {
    fontWeight: 700,
    color: "#333",
    fontSize: 14,
    marginBottom: 4
  },
  alertLocation: {
    fontSize: 12,
    color: "#999"
  },
  alertStatus: {
    padding: "4px 10px",
    borderRadius: 12,
    color: "white",
    fontSize: 11,
    fontWeight: 600
  },
  alertTime: {
    fontSize: 11,
    color: "#bbb"
  },
  modal: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000
  },
  modalContent: {
    background: "white",
    borderRadius: 16,
    padding: 32,
    maxHeight: "80vh",
    overflow: "auto",
    maxWidth: 600,
    position: "relative",
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
  },
  closeBtn: {
    position: "absolute",
    top: 16,
    right: 16,
    background: "none",
    border: "none",
    fontSize: 24,
    cursor: "pointer",
    color: "#999"
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 800,
    margin: "0 0 24px 0",
    color: "#333"
  },
  teamsListModal: {
    display: "grid",
    gap: 14
  },
  teamContactCard: {
    background: "linear-gradient(135deg, #f0f2f7 0%, #e8ecf1 100%)",
    padding: 18,
    borderRadius: 12,
    borderLeft: "4px solid #667eea"
  },
  teamContactHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10
  },
  teamContactName: {
    fontSize: 15,
    fontWeight: 800,
    color: "#333",
    marginBottom: 4
  },
  teamContactLeader: {
    fontSize: 12,
    color: "#666"
  },
  teamStatusBadge: {
    padding: "6px 12px",
    borderRadius: 16,
    color: "white",
    fontSize: 11,
    fontWeight: 700
  },
  teamContactInfo: {
    fontSize: 12,
    color: "#666",
    marginBottom: 12
  },
  callTeamBtn: {
    width: "100%",
    padding: "10px 14px",
    background: "linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)",
    color: "white",
    border: "none",
    borderRadius: 8,
    fontWeight: 700,
    cursor: "pointer",
    fontSize: 13
  }
};
