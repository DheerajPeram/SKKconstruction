import { useEffect, useState } from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
  FaPhone,
  FaArrowUp
} from "react-icons/fa";

function FloatingDock() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const percent = (scrollTop / docHeight) * 100;
      setScrollPercent(Math.round(percent));
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const scrollTopPage = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const trackClick = (name) => {
    console.log("Clicked:", name);

    if (window.gtag) {
      window.gtag("event", "click", {
        event_category: "FloatingDock",
        event_label: name
      });
    }
  };

  const btnSize = isMobile ? 44 : 52;
  const iconSize = isMobile ? 18 : 20;

  return (
    <>
      {/* Scroll Percentage */}
      <div style={progressBox}>
        {scrollPercent}%
      </div>

      {/* Floating Buttons */}
      <div style={container}>

        {/* WhatsApp */}
        <a
          href="https://wa.me/918050269300?text=Hi%20SK%20Constructions,%20I%20am%20interested%20in%20your%20construction%20services."
          target="_blank"
          rel="noreferrer"
          onClick={() => trackClick("WhatsApp")}
          style={{
            ...btn(btnSize, iconSize),
            background: "#25D366"
          }}
        >
          <FaWhatsapp />
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/skconstructions88"
          target="_blank"
          rel="noreferrer"
          onClick={() => {
            trackClick("Instagram");

            navigator.clipboard.writeText(
              "Hi SK Constructions! I am interested in your construction services. Can we connect?"
            );
          }}
          style={{
            ...btn(btnSize, iconSize),
            background: "#E1306C"
          }}
        >
          <FaInstagram />
        </a>

        {/* YouTube */}
        <a
          href="https://youtube.com"
          target="_blank"
          rel="noreferrer"
          onClick={() => trackClick("YouTube")}
          style={{
            ...btn(btnSize, iconSize),
            background: "#FF0000"
          }}
        >
          <FaYoutube />
        </a>

        {/* Call */}
        <a
          href="tel:+918050269300"
          onClick={() => trackClick("Call")}
          style={{
            ...btn(btnSize, iconSize),
            background: "#0284c7"
          }}
        >
          <FaPhone />
        </a>

        {/* Back to Top */}
        <button
          onClick={scrollTopPage}
          style={{
            ...btn(btnSize, iconSize),
            background: "#111827"
          }}
        >
          <FaArrowUp />
        </button>

      </div>
    </>
  );
}

/* Floating container */
const container = {
  position: "fixed",
  right: "12px",
  bottom: "15px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  zIndex: 999999
};

/* Dynamic button style */
const btn = (size, fontSize) => ({
  width: `${size}px`,
  height: `${size}px`,
  borderRadius: "50%",
  color: "white",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontSize: `${fontSize}px`,
  border: "none",
  cursor: "pointer",
  textDecoration: "none",
  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  transition: "all 0.3s ease"
});

/* Progress indicator */
const progressBox = {
  position: "fixed",
  top: "15px",
  right: "15px",
  background: "#111827",
  color: "white",
  padding: "8px 14px",
  borderRadius: "20px",
  fontSize: "13px",
  fontWeight: "bold",
  zIndex: 999999,
  boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
};

export default FloatingDock;
