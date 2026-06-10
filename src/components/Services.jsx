import { motion } from "framer-motion";

function Services() {
  const services = [
    {
      title: "Residential Construction",
      desc: "Villas, Apartments and Duplex Houses",
      icon: "🏠",
      color: "#f97316"
    },
    {
      title: "Commercial Construction",
      desc: "Offices and Shopping Complexes",
      icon: "🏢",
      color: "#2563eb"
    },
    {
      title: "Interior Design",
      desc: "Modern Interior Solutions",
      icon: "🛋️",
      color: "#a855f7"
    },
    {
      title: "Architectural Design & Planning",
      desc: "Structural design, planning and blueprint execution",
      icon: "📐",
      color: "#16a34a"
    }
  ];

  return (
    <section style={styles.section} id="services">

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        style={styles.heading}
      >
        Our Services
      </motion.h2>

      <div style={styles.grid}>

        {services.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            style={styles.card}
          >
            {/* ICON BOX */}
            <div
              style={{
                ...styles.iconBox,
                background: item.color
              }}
            >
              <span style={styles.icon}>{item.icon}</span>
            </div>

            <h3 style={styles.title}>{item.title}</h3>
            <p style={styles.desc}>{item.desc}</p>
          </motion.div>
        ))}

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
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "25px",
    maxWidth: "1100px",
    margin: "0 auto"
  },

  card: {
    background: "rgba(255,255,255,0.9)",
    borderRadius: "22px",
    padding: "25px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
    transition: "0.3s",
    cursor: "pointer",
    textAlign: "center"
  },

  iconBox: {
    width: "70px",
    height: "70px",
    margin: "0 auto 15px",
    borderRadius: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 6px 15px rgba(0,0,0,0.15)"
  },

  icon: {
    fontSize: "30px",
    color: "white"
  },

  title: {
    fontSize: "17px",
    marginBottom: "8px",
    color: "#111827"
  },

  desc: {
    fontSize: "13px",
    color: "#374151",
    lineHeight: "1.5"
  }
};

export default Services;