import { motion } from "framer-motion";

function About() {
  return (
    <section style={styles.section} id="about">

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        style={styles.heading}
      >
        About Us
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={styles.card}
      >
        <p style={styles.text}>
          SK Constructions is a premium construction company specializing in
          architect-designed residential and commercial structures. With a strong
          commitment to quality, durability, and modern design, we deliver projects
          that reflect excellence, trust, and long-term value.
        </p>

        <p style={styles.text}>
          Our team combines engineering expertise with innovative construction
          practices to ensure every project is executed with precision, safety,
          and superior workmanship.
        </p>

        <div style={styles.highlightRow}>
          <div style={styles.box}>
            <h3>4+ Years</h3>
            <p>Experience</p>
          </div>

          <div style={styles.box}>
            <h3>10+ Projects</h3>
            <p>Completed</p>
          </div>

          <div style={styles.box}>
            <h3>100%</h3>
            <p>Quality Focus</p>
          </div>
        </div>
      </motion.div>

    </section>
  );
}

/* 🎨 STYLES */
const styles = {
  section: {
    background: "linear-gradient(135deg, #a3b0cd, #111827)",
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

  card: {
    maxWidth: "900px",
    margin: "0 auto",
    background: "rgba(255,255,255,0.9)",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)"
  },

  text: {
    fontSize: "15px",
    lineHeight: "1.8",
    color: "#374151",
    marginBottom: "15px"
  },

  highlightRow: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "25px"
  },

  box: {
    background: "#ffffff",
    padding: "15px 20px",
    borderRadius: "12px",
    minWidth: "140px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.08)"
  }
};

export default About;