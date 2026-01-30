import { useState } from "react";
import TopNav from "../../components/TopNav";

export default function Profile() {
  const [user, setUser] = useState({
    name: "Alex Doe",
    phone: "+1 555 0100",
    email: "alex@email.com",
    address: "123 River Rd",
    blood: "O+",
    emergency: "+1 555 9999"
  });

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(user);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function saveProfile() {
    setUser(form);
    setEditing(false);
  }

  return (
    <div style={styles.page}>
      <TopNav title="Profile" />

      {/* Header */}
      <div style={styles.header}>
        <div style={styles.avatar}>{user.name[0]}</div>
        <h2 style={styles.headerTitle}>{user.name}</h2>
        <p style={styles.headerSubtitle}>{user.email}</p>
      </div>

      {/* Info Card */}
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>Personal Information</h3>
          </div>

          <div style={styles.infoRows}>
            <Row label="📞 Phone" value={user.phone} />
            <Row label="✉️ Email" value={user.email} />
            <Row label="📍 Address" value={user.address} />
            <Row label="🩸 Blood Group" value={user.blood} />
            <Row label="🆘 Emergency Contact" value={user.emergency} />
          </div>

          <button style={styles.editBtn} onClick={() => setEditing(true)}>
            ✏️ Edit Profile
          </button>
        </div>
      </div>

      {/* Edit Modal */}
      {editing && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h3 style={styles.modalTitle}>Edit Profile</h3>

            <div style={styles.formGroup}>
              <label style={styles.label}>Full Name</label>
              <Input name="name" value={form.name} onChange={handleChange} />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Phone</label>
              <Input name="phone" value={form.phone} onChange={handleChange} />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Email</label>
              <Input name="email" value={form.email} onChange={handleChange} />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Address</label>
              <Input name="address" value={form.address} onChange={handleChange} />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Blood Group</label>
              <Input name="blood" value={form.blood} onChange={handleChange} />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Emergency Contact</label>
              <Input name="emergency" value={form.emergency} onChange={handleChange} />
            </div>

            <div style={styles.modalBtns}>
              <button style={styles.saveBtn} onClick={saveProfile}>
                💾 Save Changes
              </button>
              <button
                style={styles.cancelBtn}
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={styles.row}>
      <span style={styles.rowLabel}>{label}</span>
      <span style={styles.rowValue}>{value}</span>
    </div>
  );
}

function Input({ name, value, onChange }) {
  return (
    <input
      style={styles.input}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={name}
    />
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  header: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: 40,
    textAlign: "center",
    color: "white"
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.3)",
    color: "white",
    fontSize: 48,
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto",
    marginBottom: 16,
    backdropFilter: "blur(10px)"
  },
  headerTitle: {
    fontSize: 28,
    margin: 0,
    marginBottom: 4,
    fontWeight: 700
  },
  headerSubtitle: {
    fontSize: 14,
    margin: 0,
    opacity: 0.9
  },
  container: {
    marginTop: -30,
    padding: 20,
    maxWidth: 600,
    margin: "-30px auto 0"
  },
  card: {
    background: "white",
    borderRadius: 16,
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    padding: 24,
    display: "flex",
    flexDirection: "column",
    gap: 20
  },
  cardHeader: {
    paddingBottom: 16,
    borderBottom: "1px solid #f0f0f0"
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: "#333",
    margin: 0
  },
  infoRows: {
    display: "flex",
    flexDirection: "column",
    gap: 12
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 0",
    borderBottom: "1px solid #f5f5f5"
  },
  rowLabel: {
    fontWeight: 600,
    color: "#667eea",
    fontSize: 13
  },
  rowValue: {
    color: "#333",
    fontSize: 14
  },
  editBtn: {
    padding: "12px 20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 14,
    transition: "transform 0.2s",
    marginTop: 8
  },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    fontFamily: "inherit"
  },
  modal: {
    background: "white",
    padding: 28,
    borderRadius: 16,
    width: "90%",
    maxWidth: 400,
    display: "flex",
    flexDirection: "column",
    gap: 16,
    boxShadow: "0 12px 40px rgba(0,0,0,0.2)"
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 700,
    color: "#333",
    margin: 0,
    marginBottom: 8
  },
  formGroup: {
    display: "flex",
    flexDirection: "column"
  },
  label: {
    fontSize: 12,
    fontWeight: 600,
    color: "#666",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5
  },
  input: {
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #ddd",
    fontSize: 14,
    fontFamily: "inherit"
  },
  modalBtns: {
    display: "flex",
    gap: 10,
    marginTop: 12
  },
  saveBtn: {
    flex: 1,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    padding: 10,
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 13
  },
  cancelBtn: {
    flex: 1,
    background: "#f0f0f0",
    color: "#333",
    border: "none",
    padding: 10,
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 13
  }
};
