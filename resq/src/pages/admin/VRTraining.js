import { useNavigate } from "react-router-dom";
import { useState } from "react";
import TopNav from "../../components/TopNav";

export default function VRTraining() {
  const navigate = useNavigate();
  const [selectedModule, setSelectedModule] = useState(null);
  const [completedModules, setCompletedModules] = useState([]);

  const modules = [
    {
      id: 1,
      title: "Flood Basics",
      icon: "🌊",
      duration: "15 mins",
      description: "Learn flood types, causes, and early warning signs",
      lessons: [
        "Understanding different flood types",
        "Flash floods vs. river floods",
        "Weather patterns indicating floods",
        "Safety precautions before floods"
      ],
      completed: false
    },
    {
      id: 2,
      title: "Flood Rescue Techniques",
      icon: "🛟",
      duration: "25 mins",
      description: "Master rescue operations during flood situations",
      lessons: [
        "Water rescue equipment",
        "Swimming in flood conditions",
        "Rope and raft techniques",
        "Victim rescue procedures",
        "CPR and first aid"
      ],
      completed: false
    },
    {
      id: 3,
      title: "Evacuation Procedures",
      icon: "🚨",
      duration: "20 mins",
      description: "Lead safe evacuation from flood-affected areas",
      lessons: [
        "Evacuation route planning",
        "Crowd management",
        "Communication protocols",
        "Transport coordination",
        "Special needs assistance"
      ],
      completed: false
    },
    {
      id: 4,
      title: "Shelter Management",
      icon: "🏢",
      duration: "18 mins",
      description: "Operate emergency shelters effectively",
      lessons: [
        "Shelter setup and organization",
        "Resource management",
        "Health and hygiene protocols",
        "Counseling and support",
        "Documentation and records"
      ],
      completed: false
    },
    {
      id: 5,
      title: "Medical Response",
      icon: "🏥",
      duration: "22 mins",
      description: "Handle medical emergencies in flood scenarios",
      lessons: [
        "Common flood-related injuries",
        "Disease prevention",
        "Emergency wound care",
        "Stress management",
        "Patient documentation"
      ],
      completed: false
    },
    {
      id: 6,
      title: "Team Coordination",
      icon: "👥",
      duration: "16 mins",
      description: "Work effectively with rescue and volunteer teams",
      lessons: [
        "Command structure",
        "Radio communication",
        "Task assignment",
        "Team safety protocols",
        "Incident reporting"
      ],
      completed: false
    }
  ];

  function completeModule(id) {
    if (!completedModules.includes(id)) {
      setCompletedModules([...completedModules, id]);
    }
  }

  const completionPercent = Math.round((completedModules.length / modules.length) * 100);

  return (
    <div style={styles.page}>
      <TopNav title="VR Training Program" />

      <div style={styles.banner}>
        <h1 style={styles.bannerTitle}>🎮 VR Training Academy</h1>
        <p style={styles.bannerSubtitle}>Immersive training for flood response volunteers and rescue teams</p>
      </div>

      <div style={styles.container}>
        {/* Progress Overview */}
        <div style={styles.progressCard}>
          <div style={styles.progressHeader}>
            <h3>Your Training Progress</h3>
            <span style={styles.progressPercent}>{completionPercent}%</span>
          </div>
          <div style={styles.progressBar}>
            <div
              style={{
                ...styles.progressFill,
                width: `${completionPercent}%`
              }}
            />
          </div>
          <p style={styles.progressText}>
            Completed {completedModules.length} of {modules.length} modules
          </p>
        </div>

        {/* Training Modules Grid */}
        <h2 style={styles.sectionTitle}>Available Training Modules</h2>
        <div style={styles.modulesGrid}>
          {modules.map((module) => (
            <div
              key={module.id}
              style={{
                ...styles.moduleCard,
                borderTopColor: completedModules.includes(module.id) ? "#2ecc71" : "#667eea"
              }}
              onClick={() => setSelectedModule(selectedModule === module.id ? null : module.id)}
            >
              <div style={styles.moduleIcon}>{module.icon}</div>
              <h3 style={styles.moduleName}>{module.title}</h3>
              <p style={styles.moduleDuration}>⏱️ {module.duration}</p>
              <p style={styles.moduleDescription}>{module.description}</p>
              {completedModules.includes(module.id) && (
                <div style={styles.completeBadge}>✓ Completed</div>
              )}

              {/* Expanded Module Details */}
              {selectedModule === module.id && (
                <div style={styles.moduleDetails}>
                  <h4 style={styles.lessonsTitle}>Lessons in this module:</h4>
                  <ul style={styles.lessonsList}>
                    {module.lessons.map((lesson, idx) => (
                      <li key={idx} style={styles.lessonItem}>
                        {lesson}
                      </li>
                    ))}
                  </ul>
                  <button
                    style={{
                      ...styles.completeBtn,
                      background: completedModules.includes(module.id)
                        ? "#2ecc71"
                        : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                    }}
                    onClick={() => completeModule(module.id)}
                  >
                    {completedModules.includes(module.id) ? "✓ Completed" : "Mark as Complete"}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Training Tips Section */}
        <div style={styles.tipsSection}>
          <h3 style={styles.tipsTitle}>💡 Training Tips</h3>
          <div style={styles.tipsList}>
            <div style={styles.tipCard}>
              <h4 style={styles.tipHeader}>🎯 Focus on Safety</h4>
              <p>Always prioritize your safety and that of your team during disaster response operations.</p>
            </div>
            <div style={styles.tipCard}>
              <h4 style={styles.tipHeader}>📱 Practice Regularly</h4>
              <p>Complete modules regularly to maintain readiness for emergency response situations.</p>
            </div>
            <div style={styles.tipCard}>
              <h4 style={styles.tipHeader}>🤝 Team Coordination</h4>
              <p>Effective teamwork saves lives. Focus on communication and coordination skills.</p>
            </div>
            <div style={styles.tipCard}>
              <h4 style={styles.tipHeader}>⚡ Quick Response</h4>
              <p>Time is critical in disasters. Apply your training for rapid, effective response.</p>
            </div>
          </div>
        </div>

        {/* Certification Button */}
        {completionPercent === 100 && (
          <div style={styles.certificationSection}>
            <h3 style={styles.certTitle}>🏆 Certification Available!</h3>
            <p>You have completed all training modules and are certified for disaster response operations.</p>
            <button style={styles.certBtn}>Download Certificate</button>
          </div>
        )}
      </div>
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
    padding: "60px 40px",
    textAlign: "center",
    boxShadow: "0 8px 24px rgba(102, 126, 234, 0.2)"
  },
  bannerTitle: {
    fontSize: 42,
    margin: 0,
    marginBottom: 12,
    fontWeight: 800
  },
  bannerSubtitle: {
    fontSize: 16,
    margin: 0,
    opacity: 0.95,
    fontWeight: 300
  },
  container: {
    padding: "32px 24px",
    maxWidth: 1200,
    margin: "0 auto"
  },
  progressCard: {
    background: "white",
    padding: 28,
    borderRadius: 16,
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    marginBottom: 32,
    borderTop: "5px solid #3498db"
  },
  progressHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16
  },
  progressPercent: {
    fontSize: 32,
    fontWeight: 800,
    color: "#667eea"
  },
  progressBar: {
    background: "#f0f0f0",
    height: 12,
    borderRadius: 6,
    overflow: "hidden",
    marginBottom: 12
  },
  progressFill: {
    background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
    height: "100%",
    transition: "width 0.4s ease"
  },
  progressText: {
    margin: 0,
    color: "#666",
    fontSize: 14
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 700,
    marginBottom: 24,
    color: "#333"
  },
  modulesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 20,
    marginBottom: 40
  },
  moduleCard: {
    background: "white",
    padding: 24,
    borderRadius: 16,
    borderTop: "5px solid #667eea",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
    position: "relative"
  },
  moduleIcon: {
    fontSize: 48,
    marginBottom: 12,
    lineHeight: 1
  },
  moduleName: {
    fontSize: 18,
    fontWeight: 700,
    margin: "0 0 8px 0",
    color: "#333"
  },
  moduleDuration: {
    margin: "0 0 12px 0",
    color: "#667eea",
    fontWeight: 600,
    fontSize: 13
  },
  moduleDescription: {
    margin: "0 0 16px 0",
    color: "#666",
    fontSize: 13,
    lineHeight: 1.5
  },
  completeBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    background: "#2ecc71",
    color: "white",
    padding: "6px 12px",
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 700
  },
  moduleDetails: {
    marginTop: 20,
    paddingTop: 20,
    borderTop: "1px solid #eee"
  },
  lessonsTitle: {
    fontSize: 14,
    fontWeight: 700,
    marginBottom: 12,
    color: "#333"
  },
  lessonsList: {
    margin: "0 0 16px 0",
    paddingLeft: 20,
    color: "#666",
    fontSize: 13,
    lineHeight: 1.8
  },
  lessonItem: {
    marginBottom: 6
  },
  completeBtn: {
    width: "100%",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    padding: "12px 16px",
    borderRadius: 8,
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.3s ease"
  },
  tipsSection: {
    marginBottom: 32
  },
  tipsTitle: {
    fontSize: 22,
    fontWeight: 700,
    marginBottom: 20,
    color: "#333"
  },
  tipsList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: 16
  },
  tipCard: {
    background: "linear-gradient(135deg, #f8f9fb 0%, #f0f2f7 100%)",
    padding: 20,
    borderRadius: 12,
    borderLeft: "4px solid #667eea"
  },
  tipHeader: {
    fontSize: 16,
    fontWeight: 700,
    margin: "0 0 8px 0",
    color: "#333"
  },
  certificationSection: {
    background: "linear-gradient(135deg, #f1c40f 0%, #e67e22 100%)",
    color: "#333",
    padding: 32,
    borderRadius: 16,
    textAlign: "center",
    boxShadow: "0 8px 24px rgba(241, 196, 15, 0.2)"
  },
  certTitle: {
    fontSize: 26,
    fontWeight: 800,
    margin: "0 0 12px 0"
  },
  certBtn: {
    background: "white",
    color: "#f1c40f",
    border: "none",
    padding: "12px 32px",
    borderRadius: 8,
    fontWeight: 700,
    cursor: "pointer",
    fontSize: 14,
    marginTop: 12,
    transition: "all 0.3s ease"
  }
};
