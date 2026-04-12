function FormCard({ title, children, footer }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>{title}</h2>
        {children}
        <div style={styles.footer}>{footer}</div>
      </div>
    </div>
  );
}

export default FormCard;

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  card: {
    width: "400px",
    padding: "30px",
    borderRadius: "12px",
    background: "#fff",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)"
  },
  title: {
    marginBottom: "20px",
    textAlign: "center"
  },
  footer: {
    marginTop: "15px",
    textAlign: "center"
  }
};