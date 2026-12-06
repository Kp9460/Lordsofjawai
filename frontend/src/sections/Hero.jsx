import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home" aria-label="Jawai safari video">
      <video
        className="hero-background"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/images/hero-leopard.webp"
        aria-hidden="true"
      >
        <source src="/mainvideo.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay" aria-hidden="true" />
    </section>
  );
}

export default Hero;
