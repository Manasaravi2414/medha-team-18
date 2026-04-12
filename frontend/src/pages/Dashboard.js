import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [mounted, setMounted] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCardClick = (path, event) => {
    // Add ripple effect feedback
    const card = event.currentTarget;
    card.style.transform = 'scale(0.95)';
    setTimeout(() => {
      card.style.transform = '';
      navigate(path);
    }, 150);
  };

  return (
    <div style={styles.container}>
      <div style={styles.backgroundPattern}></div>
      
      <Navbar />
      
      <div style={styles.header}>
        <h1 style={{...styles.title, opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(-20px)'}}>
          Welcome back, <span style={styles.userName}>{user?.name || "User"}</span> 
        </h1>
        <p style={{...styles.subtitle, opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(20px)'}}>
          What would you like to do today?
        </p>
      </div>

      <div style={styles.cardContainer}>
        {/* 🔍 FIND SPACES */}
        <div
          style={{
            ...styles.card,
            ...(hoveredCard === 'find' ? styles.cardHover : {}),
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.9)',
            transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
          onMouseEnter={() => setHoveredCard('find')}
          onMouseLeave={() => setHoveredCard(null)}
          onClick={(event) => handleCardClick("/spaces", event)}
        >
          <div style={styles.cardIcon}>Search</div>
          <h2 style={styles.cardTitle}>Find Spaces</h2>
          <p style={styles.cardDescription}>Search and book perfect spaces for your needs</p>
        </div>

        {/* ➕ LIST SPACE */}
        <div
          style={{
            ...styles.card,
            ...(hoveredCard === 'list' ? styles.cardHover : {}),
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.9)',
            transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.1s'
          }}
          onMouseEnter={() => setHoveredCard('list')}
          onMouseLeave={() => setHoveredCard(null)}
          onClick={(event) => handleCardClick("/add-space", event)}
        >
          <div style={styles.cardIcon}>Add</div>
          <h2 style={styles.cardTitle}>List Your Space</h2>
          <p style={styles.cardDescription}>Rent out your space and earn passive income</p>
        </div>
      </div>

      
    </div>
  );
}

export default Dashboard;

const styles = {
  container: {
    minHeight: "100vh",
    textAlign: "center",
    paddingTop: "60px",
    color: "#fff",
    position: "relative",
    overflow: "hidden",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
  },
  backgroundPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
                     radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
    pointerEvents: "none"
  },
  header: {
    position: "relative",
    zIndex: 1,
    marginBottom: "60px"
  },
  title: {
    fontSize: "3.5rem",
    fontWeight: "700",
    marginBottom: "16px",
    background: "linear-gradient(135deg, #fff 0%, #f0f0f0 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    textShadow: "0 4px 8px rgba(0,0,0,0.1)",
    transition: "all 0.8s ease-out"
  },
  userName: {
    background: "linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text"
  },
  subtitle: {
    fontSize: "1.2rem",
    opacity: 0.9,
    fontWeight: "400",
    transition: "all 0.8s ease-out 0.2s"
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "40px",
    flexWrap: "wrap",
    position: "relative",
    zIndex: 1,
    marginBottom: "80px"
  },
  card: {
    width: "320px",
    padding: "40px 30px",
    borderRadius: "24px",
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    color: "#333",
    cursor: "pointer",
    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
    border: "1px solid rgba(255,255,255,0.2)",
    position: "relative",
    overflow: "hidden",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
  },
  cardHover: {
    transform: "translateY(-8px) scale(1.02)",
    boxShadow: "0 30px 60px rgba(0,0,0,0.25)",
    background: "rgba(255, 255, 255, 1)"
  },
  cardIcon: {
    fontSize: "3rem",
    marginBottom: "20px",
    display: "inline-block",
    animation: "float 3s ease-in-out infinite"
  },
  cardTitle: {
    fontSize: "1.5rem",
    fontWeight: "600",
    marginBottom: "12px",
    color: "#2d3748"
  },
  cardDescription: {
    fontSize: "1rem",
    lineHeight: "1.6",
    color: "#718096",
    marginBottom: "20px"
  },
  cardArrow: {
    fontSize: "1.2rem",
    color: "#667eea",
    fontWeight: "bold",
    transition: "transform 0.3s ease"
  },
  statsContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "60px",
    marginTop: "40px",
    position: "relative",
    zIndex: 1,
    flexWrap: "wrap"
  },
  statItem: {
    textAlign: "center",
    opacity: 0.8
  },
  statNumber: {
    fontSize: "2rem",
    fontWeight: "700",
    marginBottom: "8px",
    background: "linear-gradient(135deg, #fff 0%, #f0f0f0 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text"
  },
  statLabel: {
    fontSize: "0.9rem",
    opacity: 0.9,
    textTransform: "uppercase",
    letterSpacing: "1px"
  }
};

// Add floating animation
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
  
  .card:hover .cardArrow {
    transform: translateX(5px);
  }
`;
document.head.appendChild(styleSheet);