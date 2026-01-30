import TopNav from "../../components/TopNav";
import { useState } from "react";
import { QRCodeSVG as QRCode } from "qrcode.react";

export default function Shelters() {
  const [selectedShelter, setSelectedShelter] = useState(null);
  const [personCount, setPersonCount] = useState("");
  const [qrCodes, setQrCodes] = useState([]);
  const [showQRModal, setShowQRModal] = useState(false);

  const shelters = [
    {
      id: 1,
      name: "Community Center A",
      address: "123 Main Street, Tambaram",
      capacity: 120,
      occupied: 60,
      distance: "0.8 km",
      time: "5 mins",
      amenities: ["Food", "Medical Care", "WiFi", "Beds"],
      phone: "+91-44-2255-1234"
    },
    {
      id: 2,
      name: "High School Gym",
      address: "45 School Road, Chromepet",
      capacity: 300,
      occupied: 240,
      distance: "1.5 km",
      time: "12 mins",
      amenities: ["Food", "Water", "Beds", "Electricity"],
      phone: "+91-44-2244-5678"
    },
    {
      id: 3,
      name: "Town Hall",
      address: "78 Municipal Plaza, Velachery",
      capacity: 80,
      occupied: 30,
      distance: "2.2 km",
      time: "18 mins",
      amenities: ["Medical Care", "WiFi", "Bathrooms"],
      phone: "+91-44-2233-9999"
    }
  ];

  function handleShelterSelect(shelter) {
    setSelectedShelter(shelter);
    setPersonCount("");
    setQrCodes([]);
  }

  function generateQRCodes() {
    if (!personCount || personCount < 1) {
      alert("Please enter valid number of persons");
      return;
    }

    const codes = [];
    for (let i = 1; i <= parseInt(personCount); i++) {
      codes.push({
        id: i,
        data: `SHELTER_${selectedShelter.id}_PERSON_${i}_${Date.now()}`,
        personName: `Person ${i}`
      });
    }
    setQrCodes(codes);
    setShowQRModal(true);
  }

  return (
    <div style={styles.page}>
      <TopNav title="Find Shelters" />

      <div style={styles.banner}>
        <h1 style={styles.bannerTitle}>🏢 Safe Shelters Nearby</h1>
        <p style={styles.bannerSubtitle}>Find secure locations with real-time capacity and clear directions</p>
      </div>

      <div style={styles.container}>
        {!selectedShelter ? (
          <>
            {/* Search Bar */}
            <div style={styles.filterBar}>
              <input
                type="text"
                placeholder="🔍 Search shelters..."
                style={styles.searchInput}
              />
            </div>

            {/* Shelters List */}
            <div style={styles.sheltersList}>
              {shelters.map((s) => {
                const percent = Math.round((s.occupied / s.capacity) * 100);
                const isAvailable = percent < 80;

                return (
                  <div key={s.id} style={styles.shelterCard}>
                    <div style={styles.cardHeader}>
                      <div style={styles.shelterInfo}>
                        <h3 style={styles.shelterName}>🏢 {s.name}</h3>
                        <p style={styles.address}>📍 {s.address}</p>
                        <div style={styles.distanceTime}>
                          <span>📏 {s.distance}</span>
                          <span style={{marginLeft: 16}}>⏱️ {s.time} away</span>
                        </div>
                      </div>
                      <div
                        style={{
                          ...styles.statusBadge,
                          background: isAvailable ? "#2ecc71" : "#e74c3c"
                        }}
                      >
                        {isAvailable ? "✓ Available" : "⚠ Nearly Full"}
                      </div>
                    </div>

                    {/* Capacity Bar */}
                    <div style={styles.capacitySection}>
                      <div style={styles.capacityLabel}>
                        <span>Occupancy: {percent}%</span>
                        <span style={styles.capacityText}>
                          {s.occupied}/{s.capacity} people
                        </span>
                      </div>
                      <div style={styles.progressContainer}>
                        <div
                          style={{
                            ...styles.progressBar,
                            width: `${percent}%`,
                            background:
                              percent > 80
                                ? "linear-gradient(90deg, #e74c3c, #c0392b)"
                                : percent > 50
                                ? "linear-gradient(90deg, #f39c12, #e67e22)"
                                : "linear-gradient(90deg, #2ecc71, #27ae60)"
                          }}
                        />
                      </div>
                    </div>

                    {/* Amenities */}
                    <div style={styles.amenitiesSection}>
                      <div style={styles.amenitiesLabel}>Facilities:</div>
                      <div style={styles.amenitiesList}>
                        {s.amenities.map((a) => (
                          <span key={a} style={styles.amenityTag}>
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div style={styles.actions}>
                      <button
                        style={styles.selectBtn}
                        onClick={() => handleShelterSelect(s)}
                      >
                        ✓ Select Shelter
                      </button>
                      <button style={styles.callBtn}>
                        📞 {s.phone}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <>
            {/* Shelter Details with Person Count */}
            <div style={styles.selectedShelterCard}>
              <button
                style={styles.backBtn}
                onClick={() => handleShelterSelect(null)}
              >
                ← Back to Shelters
              </button>

              <div style={styles.shelterDetailsHeader}>
                <h2 style={styles.selectedShelterName}>{selectedShelter.name}</h2>
                <p style={styles.selectedShelterAddress}>📍 {selectedShelter.address}</p>
              </div>

              {/* Route Information */}
              <div style={styles.routeInfo}>
                <h3 style={styles.routeTitle}>📍 Route to Shelter</h3>
                <div style={styles.routeDetails}>
                  <div style={styles.routeItem}>
                    <span style={styles.routeLabel}>Distance:</span>
                    <span style={styles.routeValue}>{selectedShelter.distance}</span>
                  </div>
                  <div style={styles.routeItem}>
                    <span style={styles.routeLabel}>Estimated Time:</span>
                    <span style={styles.routeValue}>{selectedShelter.time}</span>
                  </div>
                  <div style={styles.routeItem}>
                    <span style={styles.routeLabel}>Status:</span>
                    <span style={{...styles.routeValue, color: "#2ecc71", fontWeight: 700}}>Safe Route</span>
                  </div>
                </div>
                <button style={styles.navigateBtn}>
                  🗺️ Open in Maps
                </button>
              </div>

              {/* Person Count Input */}
              <div style={styles.personCountSection}>
                <h3 style={styles.personCountTitle}>👥 Register People</h3>
                <p style={styles.personCountDesc}>How many people are arriving at this shelter?</p>
                
                <div style={styles.inputGroup}>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={personCount}
                    onChange={(e) => setPersonCount(e.target.value)}
                    placeholder="Enter number of persons"
                    style={styles.numberInput}
                  />
                </div>

                <div style={styles.buttonGroup}>
                  <button
                    style={styles.generateQRBtn}
                    onClick={generateQRCodes}
                    disabled={!personCount}
                  >
                    🎟️ Generate QR Codes ({personCount || 0})
                  </button>
                </div>

                {personCount && (
                  <div style={styles.infoBox}>
                    <p>✓ {personCount} QR code(s) will be generated for identification at the shelter.</p>
                    <p>Each person will receive a unique QR code for check-in.</p>
                  </div>
                )}
              </div>

              {/* Amenities */}
              <div style={styles.amenitiesSection}>
                <h3 style={styles.sectionTitle}>Available Facilities</h3>
                <div style={styles.amenitiesList}>
                  {selectedShelter.amenities.map((a) => (
                    <span key={a} style={styles.amenityTag}>
                      ✓ {a}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div style={styles.contactSection}>
                <h3 style={styles.sectionTitle}>Contact Shelter</h3>
                <button style={styles.callFullBtn}>
                  📞 Call: {selectedShelter.phone}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* QR Code Modal */}
      {showQRModal && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <button
              style={styles.closeBtn}
              onClick={() => setShowQRModal(false)}
            >
              ✕
            </button>

            <h2 style={styles.modalTitle}>📋 QR Codes for {selectedShelter.name}</h2>
            <p style={styles.modalSubtitle}>Print or share these QR codes with the persons</p>

            <div style={styles.qrGrid}>
              {qrCodes.map((qr) => (
                <div key={qr.id} style={styles.qrCard}>
                  <div style={styles.qrLabel}>Person {qr.id}</div>
                  <div style={styles.qrCodeContainer}>
                    <QRCode
                      value={qr.data}
                      size={150}
                      level="H"
                      includeMargin={true}
                    />
                  </div>
                  <button
                    style={styles.printBtn}
                    onClick={() => window.print()}
                  >
                    🖨️ Print
                  </button>
                </div>
              ))}
            </div>

            <div style={styles.printAllBtn}>
              <button style={styles.printAllBtnStyle} onClick={() => window.print()}>
                🖨️ Print All QR Codes
              </button>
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
    background: "linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  banner: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    padding: "40px 32px",
    textAlign: "center",
    boxShadow: "0 8px 24px rgba(102, 126, 234, 0.2)"
  },
  bannerTitle: {
    fontSize: 36,
    margin: 0,
    marginBottom: 12,
    fontWeight: 800
  },
  bannerSubtitle: {
    fontSize: 15,
    margin: 0,
    opacity: 0.95,
    fontWeight: 300
  },
  container: {
    padding: "32px 24px",
    maxWidth: 900,
    margin: "0 auto"
  },
  filterBar: {
    marginBottom: 28
  },
  searchInput: {
    width: "100%",
    padding: "14px 18px",
    borderRadius: 10,
    border: "1px solid #ddd",
    fontSize: 14,
    fontFamily: "inherit",
    background: "white",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    transition: "all 0.3s"
  },
  sheltersList: {
    display: "grid",
    gap: 18
  },
  shelterCard: {
    background: "white",
    borderRadius: 14,
    padding: 24,
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
    borderTop: "4px solid #667eea"
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 18,
    paddingBottom: 14,
    borderBottom: "1px solid #f0f0f0"
  },
  shelterInfo: {
    flex: 1
  },
  shelterName: {
    fontSize: 18,
    fontWeight: 700,
    color: "#333",
    margin: 0,
    marginBottom: 6
  },
  address: {
    fontSize: 13,
    color: "#666",
    margin: "0 0 6px 0"
  },
  distanceTime: {
    fontSize: 12,
    color: "#999",
    display: "flex",
    gap: 8
  },
  statusBadge: {
    padding: "8px 16px",
    borderRadius: 20,
    color: "white",
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: "nowrap"
  },
  capacitySection: {
    marginBottom: 18
  },
  capacityLabel: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 13,
    color: "#666",
    marginBottom: 8,
    fontWeight: 600
  },
  capacityText: {
    fontWeight: 700,
    color: "#333"
  },
  progressContainer: {
    height: 10,
    background: "#f0f0f0",
    borderRadius: 10,
    overflow: "hidden"
  },
  progressBar: {
    height: "100%",
    transition: "width 0.3s"
  },
  amenitiesSection: {
    marginBottom: 18
  },
  amenitiesLabel: {
    fontSize: 12,
    fontWeight: 700,
    color: "#667eea",
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 0.5
  },
  amenitiesList: {
    display: "flex",
    gap: 8,
    flexWrap: "wrap"
  },
  amenityTag: {
    background: "linear-gradient(135deg, #f0f2f7 0%, #e8ecf1 100%)",
    padding: "6px 12px",
    borderRadius: 16,
    fontSize: 12,
    color: "#333",
    fontWeight: 600,
    border: "1px solid #ddd"
  },
  actions: {
    display: "flex",
    gap: 10
  },
  selectBtn: {
    flex: 1,
    padding: "12px 16px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 700,
    fontSize: 13,
    transition: "all 0.3s"
  },
  callBtn: {
    flex: 1,
    padding: "12px 16px",
    background: "#f0f0f0",
    color: "#333",
    border: "1px solid #ddd",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 13,
    transition: "all 0.3s"
  },
  backBtn: {
    background: "#f0f0f0",
    border: "1px solid #ddd",
    padding: "10px 16px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 13,
    marginBottom: 20,
    color: "#333"
  },
  selectedShelterCard: {
    background: "white",
    borderRadius: 16,
    padding: 28,
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
    borderTop: "5px solid #667eea"
  },
  shelterDetailsHeader: {
    marginBottom: 28,
    paddingBottom: 18,
    borderBottom: "2px solid #f0f0f0"
  },
  selectedShelterName: {
    fontSize: 28,
    fontWeight: 800,
    margin: 0,
    marginBottom: 8,
    color: "#333"
  },
  selectedShelterAddress: {
    fontSize: 14,
    color: "#666",
    margin: 0
  },
  routeInfo: {
    background: "linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%)",
    padding: 20,
    borderRadius: 12,
    marginBottom: 28,
    borderLeft: "4px solid #667eea"
  },
  routeTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: "#333",
    margin: "0 0 14px 0"
  },
  routeDetails: {
    display: "grid",
    gap: 12,
    marginBottom: 16
  },
  routeItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  routeLabel: {
    fontWeight: 600,
    color: "#666"
  },
  routeValue: {
    fontWeight: 700,
    color: "#333",
    fontSize: 14
  },
  navigateBtn: {
    width: "100%",
    padding: "12px 16px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: 8,
    fontWeight: 700,
    cursor: "pointer"
  },
  personCountSection: {
    background: "linear-gradient(135deg, #fff8e1 0%, #ffe0b2 100%)",
    padding: 24,
    borderRadius: 14,
    marginBottom: 28,
    borderLeft: "4px solid #f39c12"
  },
  personCountTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: "#333",
    margin: "0 0 6px 0"
  },
  personCountDesc: {
    fontSize: 13,
    color: "#666",
    margin: "0 0 16px 0"
  },
  inputGroup: {
    marginBottom: 16
  },
  numberInput: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 8,
    border: "2px solid #f39c12",
    fontSize: 14,
    fontFamily: "inherit",
    fontWeight: 600
  },
  buttonGroup: {
    display: "flex",
    gap: 10
  },
  generateQRBtn: {
    flex: 1,
    padding: "14px 16px",
    background: "linear-gradient(135deg, #f39c12 0%, #e67e22 100%)",
    color: "white",
    border: "none",
    borderRadius: 8,
    fontWeight: 700,
    cursor: "pointer",
    fontSize: 14
  },
  infoBox: {
    background: "rgba(255,255,255,0.7)",
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    fontSize: 12,
    color: "#333",
    lineHeight: 1.6
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: "#333",
    marginBottom: 14
  },
  contactSection: {
    marginTop: 24,
    paddingTop: 24,
    borderTop: "1px solid #f0f0f0"
  },
  callFullBtn: {
    width: "100%",
    padding: "14px 16px",
    background: "linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)",
    color: "white",
    border: "none",
    borderRadius: 8,
    fontWeight: 700,
    cursor: "pointer",
    fontSize: 14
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
    maxHeight: "90vh",
    overflow: "auto",
    maxWidth: 800,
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
    margin: "0 0 6px 0",
    color: "#333"
  },
  modalSubtitle: {
    fontSize: 13,
    color: "#666",
    margin: "0 0 24px 0"
  },
  qrGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 16,
    marginBottom: 24
  },
  qrCard: {
    background: "#f9f9f9",
    padding: 16,
    borderRadius: 10,
    textAlign: "center",
    border: "1px solid #eee"
  },
  qrLabel: {
    fontSize: 13,
    fontWeight: 700,
    color: "#333",
    marginBottom: 10
  },
  qrCodeContainer: {
    padding: 8,
    background: "white",
    borderRadius: 8,
    marginBottom: 10
  },
  printBtn: {
    width: "100%",
    padding: "8px 12px",
    background: "#f0f0f0",
    border: "1px solid #ddd",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 12,
    fontWeight: 600
  },
  printAllBtn: {
    display: "flex",
    gap: 10,
    paddingTop: 16,
    borderTop: "1px solid #eee"
  },
  printAllBtnStyle: {
    flex: 1,
    padding: "12px 16px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: 8,
    fontWeight: 700,
    cursor: "pointer"
  }
};
