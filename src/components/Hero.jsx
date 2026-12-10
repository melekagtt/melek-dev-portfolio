import heroImg from "../assets/hero.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="tag">Frontend Developer • Database & IT Support</p>
        <h1>Hi, I'm Abenelek Gulellate</h1>
        <p className="bio">
          Computer Science graduate building clean, responsive web interfaces and
          reliable database-backed systems.
        </p>
        <div className="actions">
          <a href="#projects" className="btn primary">
            View Projects
          </a>
          <a
            href="https://github.com/melekagtt"
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            GitHub
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img src={heroImg} alt="Abenelek Gulellate" />
      </div>
    </section>
  );
}

export default Hero;