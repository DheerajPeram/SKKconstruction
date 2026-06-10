import video from "../assets/construction-video.mp4";

function VideoSection() {
  return (
    <section className="section video-section">
      <h2>Project Walkthrough</h2>

      <div className="video-container">
        <video controls autoPlay muted loop>
          <source src={video} type="video/mp4" />
        </video>
      </div>
    </section>
  );
}

export default VideoSection;