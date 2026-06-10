import { motion } from "framer-motion";

function Hero() {
  return (
    <section style={styles.hero}>
      {/* overlay for depth (keeps your gradient visible) */}
      <div style={styles.overlay} />

      <div style={styles.content}>
        {/* floating badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={styles.badge}
        >
          Trusted Construction Company
        </motion.div>

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={styles.h1}
        >
          SK Constructions
        </motion.h1>

        {/* SUBTITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={styles.h2}
        >
          Building Dreams Into Reality
        </motion.h2>

        {/* TEXT */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={styles.p}
        >
          Premium Residential and Commercial Construction
        </motion.p>

        {/* BUTTON */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={styles.btn}
          onClick={() =>
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Get Free Consultation
        </motion.button>
      </div>

      {/* floating animated circles */}
      <div style={styles.circle1} />
      <div style={styles.circle2} />
    </section>
  );
}

/* 🎨 STYLES (YOUR ORIGINAL GRADIENT KEPT) */
const styles = {
  hero: {
    backgroundImage:
      "linear-gradient(135deg, #90786c, #5561cb), url('/images/hero.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    textAlign: "center",
    color: "white",
    padding: "20px",
    overflow: "hidden"
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.25)"
  },

  content: {
    position: "relative",
    zIndex: 2,
    maxWidth: "850px"
  },

  badge: {
    display: "inline-block",
    padding: "6px 14px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.2)",
    fontSize: "14px",
    marginBottom: "15px",
    backdropFilter: "blur(6px)"
  },

  h1: {
    fontSize: "clamp(34px, 5vw, 70px)",
    fontWeight: "bold",
    marginBottom: "10px",
    letterSpacing: "1px"
  },

  h2: {
    fontSize: "clamp(18px, 3vw, 32px)",
    marginBottom: "15px",
    color: "#95a1b1"
  },

  p: {
    fontSize: "16px",
    opacity: 0.9,
    marginBottom: "25px"
  },

  btn: {
    padding: "12px 26px",
    borderRadius: "30px",
    border: "none",
    background: "#ffffff",
    color: "#cf967a",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
    transition: "0.3s"
  },

  circle1: {
    position: "absolute",
    width: "200px",
    height: "200px",
    background: "rgba(255,255,255,0.15)",
    borderRadius: "50%",
    top: "10%",
    left: "5%",
    filter: "blur(2px)",
    animation: "float 6s infinite ease-in-out"
  },

  circle2: {
    position: "absolute",
    width: "250px",
    height: "250px",
    background: "rgba(255,255,255,0.1)",
    borderRadius: "50%",
    bottom: "10%",
    right: "5%",
    filter: "blur(3px)",
    animation: "float 8s infinite ease-in-out"
  }
};

export default Hero;