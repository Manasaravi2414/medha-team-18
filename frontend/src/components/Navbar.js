import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function Navbar() {
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    setUser(userData);
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const userData = JSON.parse(localStorage.getItem("user"));
      if (userData?.id) {
        const response = await API.get(`/notifications/user/${userData.id}`);
        setNotifications(response.data || []);
      }
    } catch (err) {
      console.log("Failed to fetch notifications:", err);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const markAsRead = async (notificationId) => {
    try {
      await API.put(`/notifications/${notificationId}/read`);
      setNotifications(prev => 
        prev.map(notif => 
          notif._id === notificationId 
            ? { ...notif, read: true }
            : notif
        )
      );
    } catch (err) {
      console.log("Failed to mark notification as read:", err);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div style={styles.navbar}>
      <div style={styles.navContainer}>
        {/* Logo */}
        <div style={styles.logo}>
          <Link to="/spaces" style={styles.logoLink}>
            <span style={styles.logoIcon}>SpaceHub</span>
          </Link>
        </div>

        {/* Navigation Links */}
        <div style={styles.navLinks}>
          <Link to="/spaces" style={styles.navLink}>
            <span style={styles.navIcon}>Browse Spaces</span>
          </Link>
          <Link to="/add-space" style={styles.navLink}>
            <span style={styles.navIcon}>List Space</span>
          </Link>
        </div>

        {/* User Actions */}
        <div style={styles.userActions}>
          {/* Notifications */}
          <div style={styles.notificationContainer}>
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              style={styles.notificationButton}
            >
              <span style={styles.notificationIcon}>Notifications</span>
              {unreadCount > 0 && (
                <span style={styles.notificationBadge}>{unreadCount}</span>
              )}
            </button>
            
            {showNotifications && (
              <div style={styles.notificationDropdown}>
                <div style={styles.notificationHeader}>
                  <h4 style={styles.notificationTitle}>Notifications</h4>
                  <button 
                    onClick={() => setShowNotifications(false)}
                    style={styles.closeButton}
                  >
                    ×
                  </button>
                </div>
                <div style={styles.notificationList}>
                  {notifications.length === 0 ? (
                    <div style={styles.noNotifications}>
                      <span style={styles.noNotificationsText}>No notifications</span>
                    </div>
                  ) : (
                    notifications.map(notification => (
                      <div 
                        key={notification._id}
                        style={{
                          ...styles.notificationItem,
                          ...(notification.read ? styles.notificationRead : {})
                        }}
                        onClick={() => markAsRead(notification._id)}
                      >
                        <div style={styles.notificationContent}>
                          <p style={styles.notificationMessage}>{notification.message}</p>
                          <span style={styles.notificationTime}>
                            {new Date(notification.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        {!notification.read && (
                          <div style={styles.unreadDot}></div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile */}
          <div style={styles.userProfile}>
            <div style={styles.userInfo}>
              <span style={styles.userName}>{user?.name || "User"}</span>
              <span style={styles.userRole}>Space Owner</span>
            </div>
            <button 
              onClick={logout}
              style={styles.logoutButton}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;

const styles = {
  navbar: {
    background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
    padding: "0",
    boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    backdropFilter: "blur(20px)",
    borderBottom: "1px solid rgba(255,255,255,0.1)"
  },
  navContainer: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "0 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    height: "80px"
  },
  logo: {
    flexShrink: 0,
    display: "flex",
    alignItems: "center"
  },
  logoLink: {
    textDecoration: "none",
    color: "#fff",
    fontSize: "1.8rem",
    fontWeight: "800",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    transition: "all 0.3s ease"
  },
  logoIcon: {
    background: "linear-gradient(135deg, #fff 0%, #f0f0f0 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    textShadow: "0 2px 4px rgba(0,0,0,0.1)"
  },
  navLinks: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
    background: "rgba(255,255,255,0.1)",
    padding: "4px",
    borderRadius: "16px",
    backdropFilter: "blur(10px)"
  },
  navLink: {
    textDecoration: "none",
    color: "rgba(255,255,255,0.95)",
    fontSize: "0.95rem",
    fontWeight: "600",
    padding: "12px 20px",
    borderRadius: "12px",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    position: "relative",
    overflow: "hidden"
  },
  navIcon: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "0.9rem"
  },
  userActions: {
    display: "flex",
    alignItems: "center",
    gap: "20px"
  },
  notificationContainer: {
    position: "relative"
  },
  notificationButton: {
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "12px",
    padding: "10px 16px",
    color: "rgba(255,255,255,0.9)",
    cursor: "pointer",
    transition: "all 0.3s ease",
    position: "relative",
    fontSize: "0.95rem",
    fontWeight: "500"
  },
  notificationIcon: {
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },
  notificationBadge: {
    position: "absolute",
    top: "-5px",
    right: "-5px",
    background: "#ef4444",
    color: "#fff",
    borderRadius: "50%",
    width: "20px",
    height: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.75rem",
    fontWeight: "700"
  },
  notificationDropdown: {
    position: "absolute",
    top: "100%",
    right: "0",
    marginTop: "10px",
    background: "rgba(255,255,255,0.98)",
    backdropFilter: "blur(20px)",
    borderRadius: "16px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
    border: "1px solid rgba(255,255,255,0.3)",
    width: "350px",
    maxHeight: "400px",
    overflow: "hidden"
  },
  notificationHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 20px",
    borderBottom: "1px solid rgba(0,0,0,0.1)"
  },
  notificationTitle: {
    margin: 0,
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "#1f2937"
  },
  closeButton: {
    background: "none",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
    color: "#6b7280",
    padding: "0"
  },
  notificationList: {
    maxHeight: "300px",
    overflowY: "auto"
  },
  noNotifications: {
    padding: "40px 20px",
    textAlign: "center"
  },
  noNotificationsText: {
    color: "#6b7280",
    fontSize: "0.95rem"
  },
  notificationItem: {
    padding: "16px 20px",
    borderBottom: "1px solid rgba(0,0,0,0.05)",
    cursor: "pointer",
    transition: "background 0.2s ease",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  notificationRead: {
    background: "rgba(0,0,0,0.02)",
    opacity: 0.7
  },
  notificationContent: {
    flex: 1
  },
  notificationMessage: {
    margin: "0 0 4px 0",
    fontSize: "0.9rem",
    color: "#1f2937",
    lineHeight: "1.4"
  },
  notificationTime: {
    fontSize: "0.8rem",
    color: "#6b7280"
  },
  unreadDot: {
    width: "8px",
    height: "8px",
    background: "#667eea",
    borderRadius: "50%",
    flexShrink: 0
  },
  userProfile: {
    display: "flex",
    alignItems: "center",
    gap: "16px"
  },
  userInfo: {
    textAlign: "right",
    marginRight: "8px"
  },
  userName: {
    display: "block",
    color: "#fff",
    fontSize: "0.95rem",
    fontWeight: "600"
  },
  userRole: {
    display: "block",
    color: "rgba(255,255,255,0.7)",
    fontSize: "0.8rem"
  },
  logoutButton: {
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "12px",
    padding: "10px 20px",
    color: "rgba(255,255,255,0.9)",
    cursor: "pointer",
    transition: "all 0.3s ease",
    fontSize: "0.95rem",
    fontWeight: "500"
  }
};