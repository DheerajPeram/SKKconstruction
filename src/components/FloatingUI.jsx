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

  // 📊 Scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const scrolled = (scrollTop / docHeight) * 100;
      setScrollPercent(Math.round(scrolled));
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🔼 scroll to top
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 📊 click tracking (optional GA)
  const trackClick = (name) => {
    console.log("Clicked:", name);

    if (window.gtag) {
      window.gtag("event", "click", {
        event_category: "FloatingDock",
        event_label: name
      });
    }
  };

  return (
    <>
      {/* 📊 SCROLL % INDICATOR */}
      <div style={progressBox}>{scrollPercent}%</div>

      {/* 🔥 FLOATING BUTTON STACK */}
      <div style={container}>

        {/* WhatsApp */}
        <a
          href="https://wa.me/918050269300?text=Hi Shankar,%20I%20am%20interested%20in%20your%20construction%20services.%20So,%20can we connect once in a while. "
          target="_blank"
          rel="noreferrer"
          onClick={() => trackClick("WhatsApp")}
          style={{ ...btn, background: "#25D366" }}
        >
          <FaWhatsapp />
        </a>

        {/* Instagram */}
<a
  href="https://www.instagram.com/skconstructions88?igsh=MmlrbzV5dmR3NjBo"
  target="_blank"
  rel="noreferrer"
  onClick={() => {
    trackClick("Instagram");

    // 📋 auto copy message
    navigator.clipboard.writeText(
      "Hi SK Constructions! I am interested in your construction services. Can we connect?"
    );
  }}
  style={{ ...btn, background: "#E1306C" }}
>
  <FaInstagram />
</a>
        {/* YouTube */}
        <a
          href="https://youtube.com/YOUR_CHANNEL"
          target="_blank"
          rel="noreferrer"
          onClick={() => trackClick("YouTube")}
          style={{ ...btn, background: "#FF0000" }}
        >
          <FaYoutube />
        </a>

        {/* Call */}
        <a
          href="tel:+918050269300"
          onClick={() => trackClick("Call")}
          style={{ ...btn, background: "#0ea5e9" }}
        >
          <FaPhone />
        </a>

        {/* Back to Top */}
        <button
          onClick={scrollTop}
          style={{ ...btn, background: "#111827" }}
        >
          <FaArrowUp />
        </button>

      </div>
    </>
  );
}

/* 📦 Container */
const container = {
  position: "fixed",
  right: "20px",
  bottom: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  zIndex: 9999
};

/* 🔘 Buttons */
const btn = {
  width: "50px",
  height: "50px",
  borderRadius: "50%",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "18px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  cursor: "pointer",
  border: "none"
};

/* 📊 Progress indicator */
const progressBox = {
  position: "fixed",
  top: "80px",
  right: "20px",
  background: "#111827",
  color: "white",
  padding: "8px 12px",
  borderRadius: "20px",
  fontSize: "14px",
  zIndex: 9999,
  boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
};

export default FloatingDock;