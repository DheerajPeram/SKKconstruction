function Footer() {
  return (
    <footer style={styles.footer}>

      <div style={styles.container}>

        {/* LEFT - BRAND */}
        <div style={styles.col}>
          <h2 style={styles.logo}>SK Construction</h2>
          <p style={styles.tagline}>
            Building Dreams Into Reality with Quality, Trust & Excellence.
          </p>
        </div>

        {/* MIDDLE - QUICK INFO */}
        <div style={styles.col}>
          <h3 style={styles.title}>Quick Info</h3>
          <p style={styles.text}>✔ Residential Construction</p>
          <p style={styles.text}>✔ Commercial Projects</p>
          <p style={styles.text}>✔ Interior Solutions</p>
          <p style={styles.text}>✔ Architecture Planning</p>
        </div>

        {/* RIGHT - CONTACT */}
        <div style={styles.col}>
          <h3 style={styles.title}>Contact</h3>

          <p style={styles.text}>
            📞 <a href="tel:+918050269300" style={styles.link}>+91 8050269300</a>
          </p>

          <p style={styles.text}>
            📧 <a href="mailto:skconstructions@gmail.com" style={styles.link}>
              skconstructions@gmail.com
            </a>
          </p>

          <p style={styles.text}>📍 Karnataka, India</p>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div style={styles.bottom}>
        <p>© 2026 SK Construction. All Rights Reserved.</p>
        <p>Designed & Developed by <b>Dheeraj Reddy</b></p>
      </div>

    </footer>
  );
}

/* 🎨 STYLES */
const styles = {
  footer: {
    backgroundImage: "linear-gradient(135deg, #4e2b1a, #423663)",
    color: "#ffffff",
    padding: "60px 20px 20px",
    marginTop: "50px"
  },

  container: {
    maxWidth: "1100px",
    margin: "auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "30px",
    paddingBottom: "30px"
  },

  col: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  logo: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#facc15"
  },

  tagline: {
    fontSize: "14px",
    color: "#cbd5e1",
    lineHeight: "1.6"
  },

  title: {
    fontSize: "16px",
    marginBottom: "8px",
    color: "#f8fafc",
    fontWeight: "600"
  },

  text: {
    fontSize: "13px",
    color: "#cbd5e1"
  },

  link: {
    color: "#38bdf8",
    textDecoration: "none"
  },

  bottom: {
    borderTop: "1px solid rgba(255,255,255,0.1)",
    marginTop: "20px",
    paddingTop: "15px",
    textAlign: "center",
    fontSize: "12px",
    color: "#94a3b8",
    lineHeight: "1.6"
  }
};

export default Footer;