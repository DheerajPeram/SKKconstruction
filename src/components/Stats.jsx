import { motion } from "framer-motion";

function Stats() {
  const stats = [
    {
      number: "10+",
      label: "Projects Completed",
      icon: "🏗️"
    },
    {
      number: "4+",
      label: "Years Experience",
      icon: "📅"
    },
    {
      number: "40+",
      label: "Happy Clients",
      icon: "😊"
    }
  ];

  return (
    <section style={styles.section}>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        style={styles.heading}
      >
        Our Achievements
      </motion.h2>

      <div style={styles.grid}>

        {stats.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            viewport={{ once: true }}
            style={styles.card}
          >
            <div style={styles.icon}>{item.icon}</div>

            <h1 style={styles.number}>{item.number}</h1>

            <p style={styles.label}>{item.label}</p>
          </motion.div>
        ))}

      </div>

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

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "25px",
    maxWidth: "900px",
    margin: "0 auto"
  },

  card: {
    background: "rgba(255,255,255,0.85)",
    borderRadius: "20px",
    padding: "25px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
    transition: "0.3s",
    cursor: "pointer"
  },

  icon: {
    fontSize: "28px",
    marginBottom: "10px"
  },

  number: {
    fontSize: "36px",
    margin: "10px 0",
    color: "#111827"
  },

  label: {
    fontSize: "14px",
    color: "#374151"
  }
};

export default Stats;