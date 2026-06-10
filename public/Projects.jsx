import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Images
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
    autoplaySpeed: 2000,
    speed: 700,

    slidesToShow: 3,
    slidesToScroll: 1,

    centerMode: false,      // 🔥 FIX OVERLAP
    variableWidth: false,   // 🔥 FIX WIDTH ISSUE

    arrows: true,
    pauseOnHover: true,

    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 }
      }
    ]
  };

  const projects = [
    { img: img1, title: "Luxury Villa", location: "Bangalore" },
    { img: img2, title: "Modern Residence", location: "Hyderabad" },
    { img: img3, title: "Premium Apartment Block", location: "Chennai" },
    { img: img4, title: "Premium Apartment", location: "Mumbai" },
    { img: img5, title: "Commercial Complex", location: "Pune" }
  ];

  return (
    <section
      style={{
        background: "#0f172a",
        padding: "60px 10px",
        textAlign: "center",
        color: "white"
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>
        Our Architectural Projects
      </h2>

      <div style={{ width: "90%", margin: "0 auto" }}>
        <Slider {...settings}>
          {projects.map((p, index) => (
            <div key={index}>
              <div className="project-card">
                <img
                  src={p.img}
                  alt={p.title}
                  className="project-img"
                />

                <div className="overlay">
                  <h3>{p.title}</h3>
                  <p>{p.location}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

export default Projects;