import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TopNav from "../../components/TopNav";

export default function History() {
  const navigate = useNavigate();

  const reports = [
    { id: 101, type: "Flood", date: "2026-01-10", status: "Resolved", location: "Tambaram" },
    { id: 102, type: "Road Block", date: "2026-01-18", status: "In Progress", location: "Chromepet" },
    { id: 103, type: "Medical", date: "2026-01-20", status: "Pending", location: "Velachery" },
    { id: 104, type: "Flood", date: "2026-01-22", status: "Resolved", location: "Tambaram" }
  ];

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = reports.filter((r) => {
    const matchesFilter = filter === "All" || r.status === filter;
    const matchesSearch =
      r.type.toLowerCase().includes(search.toLowerCase()) ||
      r.id.toString().includes(search);
    return matchesFilter && matchesSearch;
  });

  function getStatusColor(status) {
    if (status === "Resolved") return "#2ecc71";
    if (status === "In Progress") return "#f39c12";
    return "#e74c3c";
  }

  function getIcon(type) {
    if (type === "Flood") return "🌊";
    if (type === "Road Block") return "🚧";
    if (type === "Medical") return "🏥";
    return "⚠️";
  }

  return (
    <div style={styles.page}>
      <TopNav title="My Reports" />

      <div style={styles.banner}>
        <h1 style={styles.bannerTitle}>Report History</h1>
        <p style={styles.bannerSubtitle}>View all your past emergency reports</p>
      </div>

      <div style={styles.container}>
        {/* Search */}
        <input
          style={styles.search}
          placeholder="🔍 Search by type or case ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Filters */}
        <div style={styles.filters}>
          {["All", "Pending", "In Progress", "Resolved"].map((f) => (
            <button
              key={f}
              style={{
                ...styles.filterBtn,
                background: filter === f ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" : "#f0f0f0",
                color: filter === f ? "white" : "#666"
              }}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📋</div>
            <p style={styles.emptyText}>No reports found</p>
          </div>
        ) : (
          <div style={styles.timeline}>
            {filtered.map((r) => (
              <div
                key={r.id}
                style={styles.card}
                onClick={() => navigate(`/history/${r.id}`)}
              >
                <div style={{ ...styles.leftDot, background: getStatusColor(r.status) }} />

                <div style={styles.content}>
                  <div style={styles.row}>
                    <div>
                      <div style={styles.title}>
                        {getIcon(r.type)} {r.type}
                      </div>
                      <div style={styles.location}>📍 {r.location}</div>
                    </div>
                    <span
                      style={{
                        ...styles.status,
                        background: getStatusColor(r.status)
                      }}
                    >
                      {r.status}
                    </span>
                  </div>

                  <div style={styles.meta}>
                    <div style={styles.date}>📅 {r.date}</div>
                    <div style={styles.case}>Case #{r.id}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
    maxWidth: 800,
    margin: "0 auto"
  },
  search: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 8,
    border: "1px solid #ddd",
    fontSize: 14,
    fontFamily: "inherit",
    marginBottom: 16,
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
  },
  filters: {
    display: "flex",
    gap: 8,
    marginBottom: 24,
    flexWrap: "wrap"
  },
  filterBtn: {
    border: "none",
    padding: "8px 16px",
    borderRadius: 20,
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 13,
    transition: "all 0.2s"
  },
  timeline: {
    display: "flex",
    flexDirection: "column",
    gap: 12
  },
  card: {
    position: "relative",
    display: "flex",
    background: "white",
    borderRadius: 12,
    padding: 16,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    cursor: "pointer",
    transition: "all 0.2s"
  },
  leftDot: {
    width: 6,
    borderRadius: 3,
    marginRight: 16,
    flexShrink: 0
  },
  content: {
    flex: 1
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start"
  },
  title: {
    fontWeight: 700,
    fontSize: 15,
    color: "#333",
    marginBottom: 4
  },
  location: {
    fontSize: 12,
    color: "#999"
  },
  meta: {
    display: "flex",
    gap: 16,
    marginTop: 8
  },
  date: {
    fontSize: 12,
    color: "#999"
  },
  case: {
    fontSize: 12,
    color: "#ccc"
  },
  status: {
    padding: "6px 12px",
    borderRadius: 16,
    fontSize: 12,
    color: "white",
    fontWeight: 600,
    whiteSpace: "nowrap"
  },
  emptyState: {
    textAlign: "center",
    padding: 40,
    background: "white",
    borderRadius: 12,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 12
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
    margin: 0
  }
};
