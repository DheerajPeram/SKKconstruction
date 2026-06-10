import { motion } from "framer-motion";
import MD from "../assets/MD.jpeg";
import KiranTella from "../assets/KiranTella.jpeg";

function Leadership() {
  return (
    <section style={styles.section}>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        style={styles.heading}
      >
        Leadership Team
      </motion.h1>

      <div style={styles.grid}>

        {/* Director */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={styles.card}
        >
          <div style={styles.imgBox}>
            <img src={KiranTella} alt="Director" style={styles.img} />
          </div>

          <h2 style={styles.name}>Mr. Kiran Kumar Reddy</h2>
          <h4 style={styles.role}>Director</h4>

          <p style={styles.text}>
            Civil Engineer with 11+ years of experience in bridges, railway
            infrastructure, and apartment projects. Expertise in structural execution,
            site management, and delivering high-quality construction projects.
          </p>
        </motion.div>

        {/* Managing Director */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          style={styles.card}
        >
          <div style={styles.imgBox}>
            <img src={MD} alt="Managing Director" style={styles.img} />
          </div>

          <h2 style={styles.name}>Mr. Shankar Reddy</h2>
          <h4 style={styles.role}>Managing Director</h4>

          <p style={styles.text}>
            Civil Engineer with 11+ years of experience in residential and commercial
            construction. Strong focus on quality, structural integrity, and timely
            project delivery.
          </p>
        </motion.div>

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
  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap"
  },

  card: {
    width: "300px",
    background: "rgba(255,255,255,0.95)",
    borderRadius: "16px",
    padding: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    textAlign: "center",
    transition: "0.3s",
    cursor: "pointer"
  },

  /* 🔥 CLEAN PROFILE IMAGE WRAPPER */
  imgBox: {
    width: "130px",
    height: "130px",
    margin: "0 auto 15px",
    borderRadius: "50%",
    border: "3px solid #f97316",
    padding: "6px",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
  },

  /* 🔥 FIXED IMAGE FIT */
  img: {
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    objectFit: "cover",
    transform: "scale(0.95)" // ensures face is never cut
  },

  name: {
    fontSize: "18px",
    marginBottom: "5px",
    color: "#111827"
  },

  role: {
    color: "#f97316",
    marginBottom: "10px"
  },

  text: {
    fontSize: "13px",
    lineHeight: "1.6",
    color: "#374151"
  }
};

export default Leadership;