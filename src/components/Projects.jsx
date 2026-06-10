import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";

// IMAGES
import img1 from "../assets/01.jpeg";
import img2 from "../assets/02.jpeg";
import img3 from "../assets/03.jpeg";
import img4 from "../assets/04.jpeg";
import img5 from "../assets/05.jpeg";

function Projects() {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4200,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: true,
    centerMode: true,
    centerPadding: "0px"
  };

  const projects = [
    { img: img1, title: "Luxury Villa" },
    { img: img2, title: "Modern Residence" },
    { img: img3, title: "Contemporary House" },
    { img: img4, title: "Premium Apartment" },
    { img: img5, title: "Commercial Building" }
  ];

  return (
    <section style={styles.section}>
      
      {/* 🔥 BOLD ANIMATED TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        style={styles.heading}
      >
        Our Architectural Projects
      </motion.h2>

      <div style={styles.wrapper}>
        <Slider {...settings}>
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div style={styles.card}>
                <img src={p.img} alt={p.title} style={styles.img} />
                <h3 style={styles.title}>{p.title}</h3>
              </div>
            </motion.div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

/* 🎨 STYLES */
const styles = {
  section: {
    background: "linear-gradient(135deg, #cf967a, #e3b39c)",
    padding: "70px 10px",
    textAlign: "center",
    color: "white"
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

  wrapper: {
    width: "100%",
    maxWidth: "600px",
    margin: "0 auto"
  },

  card: {
    padding: "10px",
    textAlign: "center"
  },

  img: {
    width: "100%",
    height: "320px",
    objectFit: "cover",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
    transition: "0.3s"
  },

  title: {
    fontSize: "17px",
    marginBottom: "8px",
    color: "#111827"
  },
};

export default Projects;