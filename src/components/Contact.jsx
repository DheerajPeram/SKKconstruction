function Contact() {
  return (
    <section style={styles.section} id="contact">

      <h2 style={styles.heading}>Contact Us</h2>

      {/* TOP: ROUND CONTACT CIRCLES */}
      <div style={styles.row}>

        <div style={styles.circle}>
          <div style={styles.icon}>📞</div>
          <p style={styles.text}>+91 8050269300</p>
        </div>

        <div style={styles.circle}>
          <div style={styles.icon}>📧</div>
          <p style={styles.text}>skconstructions2@gmail.com</p>
        </div>

        <div style={styles.circle}>
          <div style={styles.icon}>📍</div>
          <p style={styles.text}>Karnataka, India</p>
        </div>

      </div>

      {/* BIG MAP BELOW */}
      <div style={styles.mapContainer}>
        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.3806122675796!2d77.65384960000002!3d13.075047600000008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae19bc3a2d18bd%3A0xb45c5baa73ed9c9d!2sHush%20Fields%20by%20Livingwalls!5e0!3m2!1sen!2sin!4v1781001594862!5m2!1sen!2sin"
          style={styles.map}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

    </section>
  );
}

/* 🎨 STYLES */
const styles = {
  section: {
    background: "linear-gradient(135deg, #cf967a, #e3b39c)",
    padding: "70px 20px",
    textAlign: "center"
  },

   heading: {
    marginBottom: "35px",
    fontSize: "34px",
    fontWeight: "900",   // 🔥 BOLD
    letterSpacing: "2px",
    textTransform: "uppercase",
    color: "#120d0d",
    textShadow: "0 3px 10px rgba(0,0,0,0.3)"
  },
  /* 🔥 ROW FOR 3 CIRCLES */
  row: {
    display: "flex",
    justifyContent: "center",
    gap: "40px",
    flexWrap: "wrap",
    marginBottom: "50px"
  },

  /* 🔥 ROUND CONTAINER */
  circle: {
    width: "180px",
    height: "180px",
    borderRadius: "50%",
    background: "rgba(214, 204, 194, 0.9)",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "15px",
    transition: "0.3s",
    cursor: "pointer"
  },

  icon: {
    fontSize: "28px",
    marginBottom: "10px"
  },

  text: {
    fontSize: "13px",
    color: "#374151",
    textAlign: "center"
  },

  /* BIG MAP */
  mapContainer: {
    width: "100%",
    maxWidth: "1100px",
    margin: "0 auto",
    borderRadius: "18px",
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
  },

  map: {
    width: "100%",
    height: "450px",
    border: "0"
  }
};

export default Contact;