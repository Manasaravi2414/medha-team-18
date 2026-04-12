import { Link } from "react-router-dom";

function Layout({ children }) {
  return (
    <div>
      <nav style={styles.nav}>
        <h2 style={styles.logo}>SpaceHub</h2>
        <div>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/add" style={styles.link}>Add Space</Link>
          <Link to="/login" style={styles.link}>Login</Link>
        </div>
      </nav>

      <div style={styles.container}>{children}</div>
    </div>
  );
}

export default Layout;

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 40px",
    background: "#111",
    color: "#fff"
  },
  logo: {
    margin: 0
  },
  link: {
    color: "#fff",
    marginLeft: "20px",
    textDecoration: "none"
  },
  container: {
    padding: "30px"
  }
};