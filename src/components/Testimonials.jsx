import { motion } from "framer-motion";

function Testimonials() {
  const reviews = [
    {
      text: "Excellent workmanship and timely completion.",
      name: "Residential Client"
    },
    {
      text: "Professional team with quality construction.",
      name: "Commercial Client"
    },
    {
      text: "Highly recommended for villa projects.",
      name: "Villa Owner"
    },
    {
      text: "Very satisfied with execution and planning.",
      name: "Apartment Client"
    },
    {
      text: "Great planning and strong technical team.",
      name: "Project Investor"
    },
    {
      text: "Delivered before deadline with top quality.",
      name: "Home Owner"
    },
    {
      text: "Best construction experience we had.",
      name: "Happy Customer"
    },
    {
      text: "Trustworthy and highly professional service.",
      name: "Real Estate Partner"
    }
  ];

  const colors = [
    "#FFE4E6", "#E0F2FE", "#DCFCE7", "#F3E8FF",
    "#FEF3C7", "#FDE68A", "#DBEAFE", "#F1F5F9"
  ];

  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>What Our Clients Say</h2>

      <div style={styles.grid}>

        {reviews.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            viewport={{ once: true }}
            style={{
              ...styles.card,
              background: colors[index % colors.length]
            }}
          >

            {/* STAR ANIMATION */}
            <div style={styles.stars}>⭐⭐⭐⭐⭐</div>

            <p style={styles.text}>"{item.text}"</p>

            <h4 style={styles.name}>{item.name}</h4>

          </motion.div>
        ))}

      </div>
    </section>
  );
}

/* 🎨 STYLES */
const styles = {
  section: {
    padding: "80px 20px",
    textAlign: "center",
    background: "linear-gradient(135deg, #a3b0cd, #111827)",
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
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
    maxWidth: "1200px",
    margin: "0 auto"
  },

  /* 🔥 ROUND PROFESSIONAL CARD */
  card: {
    padding: "22px",
    borderRadius: "999px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
    textAlign: "center",
    minHeight: "190px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    transition: "0.3s",
    border: "1px solid rgba(0,0,0,0.05)"
  },

  stars: {
    fontSize: "15px",
    marginBottom: "10px",
    animation: "twinkleStars 1.3s infinite linear"
  },

  text: {
    fontSize: "13px",
    color: "#374151",
    marginBottom: "10px",
    padding: "0 12px"
  },

  name: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#111827"
  }
};

export default Testimonials;