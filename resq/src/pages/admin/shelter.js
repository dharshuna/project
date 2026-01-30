import { useState } from "react";
import TopNav from "../../components/TopNav";

export default function Shelter() {
  const [shelters, setShelters] = useState([
    { id: 1, name: "Community Center A", capacity: 120, occupied: 60, address: "123 Main St" },
    { id: 2, name: "School Gym", capacity: 200, occupied: 150, address: "456 Education Rd" }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", capacity: "", address: "" });

  function addShelter() {
    if (form.name && form.capacity && form.address) {
      setShelters([...shelters, { id: Date.now(), ...form, occupied: 0 }]);
      setForm({ name: "", capacity: "", address: "" });
      setShowForm(false);
    }
  }

  function deleteShelter(id) {
    setShelters(shelters.filter((s) => s.id !== id));
  }

  function editShelter(id) {
    const shelter = shelters.find((s) => s.id === id);
    setForm(shelter);
    setShowForm(true);
    setShelters(shelters.filter((s) => s.id !== id));
  }

  return (
    <div style={styles.page}>
      <TopNav title="Manage Shelters" />

      <div style={styles.banner}>
        <h1 style={styles.bannerTitle}>Shelter Management</h1>
        <p style={styles.bannerSubtitle}>Manage emergency shelters and capacity</p>
      </div>

      <div style={styles.container}>
        <button style={styles.addBtn} onClick={() => setShowForm(true)}>
          ➕ Add New Shelter
        </button>

        {/* Form Modal */}
        {showForm && (
          <div style={styles.formContainer}>
            <div style={styles.formCard}>
              <h3 style={styles.formTitle}>Add Shelter</h3>
              <input
                style={styles.input}
                placeholder="Shelter name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Capacity"
                type="number"
                value={form.capacity}
                onChange={(e) => setForm({ ...form, capacity: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
              <div style={styles.formActions}>
                <button style={styles.saveBtn} onClick={addShelter}>
                  Save
                </button>
                <button style={styles.cancelBtn} onClick={() => setShowForm(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Shelters List */}
        <div style={styles.sheltersList}>
          {shelters.map((s) => {
            const occupancyPercent = Math.round((s.occupied / s.capacity) * 100);
            return (
              <div key={s.id} style={styles.shelterCard}>
                <div style={styles.shelterHeader}>
                  <div>
                    <h4 style={styles.shelterName}>🏢 {s.name}</h4>
                    <p style={styles.shelterAddress}>📍 {s.address}</p>
                  </div>
                  <div style={styles.shelterActions}>
                    <button style={styles.editBtn} onClick={() => editShelter(s.id)}>
                      ✏️
                    </button>
                    <button style={styles.deleteBtn} onClick={() => deleteShelter(s.id)}>
                      🗑️
                    </button>
                  </div>
                </div>

                <div style={styles.shelterStats}>
                  <div style={styles.stat}>
                    <span style={styles.statLabel}>Capacity:</span>
                    <span style={styles.statValue}>{s.capacity}</span>
                  </div>
                  <div style={styles.stat}>
                    <span style={styles.statLabel}>Occupied:</span>
                    <span style={styles.statValue}>{s.occupied}</span>
                  </div>
                  <div style={styles.stat}>
                    <span style={styles.statLabel}>Occupancy:</span>
                    <span
                      style={{
                        ...styles.statValue,
                        color: occupancyPercent > 80 ? "#e74c3c" : "#2ecc71"
                      }}
                    >
                      {occupancyPercent}%
                    </span>
                  </div>
                </div>

                <div style={styles.progressBar}>
                  <div
                    style={{
                      ...styles.progressFill,
                      width: `${occupancyPercent}%`,
                      background: occupancyPercent > 80 ? "#e74c3c" : occupancyPercent > 50 ? "#f39c12" : "#2ecc71"
                    }}
                  />
                </div>
              </div>
            );
          })}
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
    maxWidth: 1000,
    margin: "0 auto"
  },
  addBtn: {
    padding: "12px 20px",
    background: "linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 14,
    marginBottom: 24,
    transition: "transform 0.2s"
  },
  formContainer: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000
  },
  formCard: {
    background: "white",
    padding: 28,
    borderRadius: 12,
    width: "90%",
    maxWidth: 400,
    boxShadow: "0 12px 40px rgba(0,0,0,0.2)"
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 700,
    margin: 0,
    marginBottom: 16,
    color: "#333"
  },
  input: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #ddd",
    fontSize: 14,
    fontFamily: "inherit",
    marginBottom: 12,
    boxSizing: "border-box"
  },
  formActions: {
    display: "flex",
    gap: 10,
    marginTop: 16
  },
  saveBtn: {
    flex: 1,
    padding: "10px 14px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600
  },
  cancelBtn: {
    flex: 1,
    padding: "10px 14px",
    background: "#f0f0f0",
    color: "#333",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600
  },
  sheltersList: {
    display: "grid",
    gap: 16
  },
  shelterCard: {
    background: "white",
    padding: 20,
    borderRadius: 12,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },
  shelterHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
    paddingBottom: 12,
    borderBottom: "1px solid #f0f0f0"
  },
  shelterName: {
    fontSize: 16,
    fontWeight: 700,
    color: "#333",
    margin: 0,
    marginBottom: 4
  },
  shelterAddress: {
    fontSize: 12,
    color: "#999",
    margin: 0
  },
  shelterActions: {
    display: "flex",
    gap: 8
  },
  editBtn: {
    padding: "6px 10px",
    background: "#3498db",
    color: "white",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 12
  },
  deleteBtn: {
    padding: "6px 10px",
    background: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 12
  },
  shelterStats: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 12,
    marginBottom: 12
  },
  stat: {
    background: "#f9f9f9",
    padding: 10,
    borderRadius: 8,
    textAlign: "center"
  },
  statLabel: {
    fontSize: 11,
    color: "#999",
    display: "block",
    marginBottom: 4
  },
  statValue: {
    fontSize: 16,
    fontWeight: 700,
    color: "#333"
  },
  progressBar: {
    height: 8,
    background: "#f0f0f0",
    borderRadius: 10,
    overflow: "hidden"
  },
  progressFill: {
    height: "100%",
    transition: "width 0.3s"
  }
};
