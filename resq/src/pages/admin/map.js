import TopNav from "../../components/TopNav";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function AdminMap() {
  const incidents = [
    { id: 1, type: "Flood", pos: [13.09, 80.28], status: "Active", time: "10 mins ago" },
    { id: 2, type: "Medical", pos: [13.07, 80.25], status: "Responded", time: "25 mins ago" },
    { id: 3, type: "Road Block", pos: [13.085, 80.29], status: "Active", time: "5 mins ago" }
  ];

  const centerPos = [13.0827, 80.2707];

  return (
    <div style={styles.page}>
      <TopNav title="Incident Map" />

      <MapContainer center={centerPos} zoom={13} style={styles.map}>
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {incidents.map((i) => (
          <Marker key={i.id} position={i.pos}>
            <Popup>
              <div style={styles.popupContent}>
                <strong>{i.type}</strong>
                <br />
                <small style={{ color: i.status === "Active" ? "#e74c3c" : "#2ecc71" }}>
                  ● {i.status}
                </small>
                <br />
                <small>{i.time}</small>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Danger zones */}
        <Circle center={[13.09, 80.28]} radius={500} pathOptions={{ color: "#e74c3c", fillOpacity: 0.1 }} />
        <Circle center={[13.085, 80.29]} radius={400} pathOptions={{ color: "#f39c12", fillOpacity: 0.1 }} />
      </MapContainer>

      {/* Legend */}
      <div style={styles.legend}>
        <h4 style={styles.legendTitle}>Active Incidents</h4>
        {incidents.map((i) => (
          <div key={i.id} style={styles.legendItem}>
            <span
              style={{
                ...styles.legendDot,
                background: i.status === "Active" ? "#e74c3c" : "#2ecc71"
              }}
            />
            <span>
              <strong>{i.type}</strong> - {i.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f5f5",
    position: "relative",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  map: {
    height: "calc(100vh - 60px)",
    width: "100%",
    margin: 0,
    borderRadius: 0,
    zIndex: 10
  },
  popupContent: {
    padding: "4px 0",
    fontSize: 12
  },
  legend: {
    position: "fixed",
    bottom: 20,
    left: 20,
    background: "white",
    padding: "16px 20px",
    borderRadius: 10,
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    zIndex: 999,
    maxWidth: 300
  },
  legendTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: "#333",
    margin: 0,
    marginBottom: 12
  },
  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 12,
    marginBottom: 8,
    color: "#666"
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    flexShrink: 0
  }
};
