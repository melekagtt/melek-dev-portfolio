import { Link } from "react-router-dom";
import profileImg from "../assets/home-profile.jpg";
function Home() {
  return (
    <section className="home-page">
      <div className="home-bg-overlay">
        <div className="hero">
          <div className="hero-content">
            <p className="tag">Frontend Developer • Database &amp; IT Support</p>
            <h1 className="hero-name-caps">HI, I&apos;M ABENELEK GULELLATE</h1>
            <p className="bio">
              Computer Science graduate building clean, responsive web
              interfaces, reliable database-backed systems, and practical visual
              solutions.
            </p>
            <div className="actions">
              <Link to="/projects" className="btn primary">
                View Projects
              </Link>
              <Link to="/contact" className="btn secondary">
                Contact Me
              </Link>
            </div>
          </div>

          <div className="hero-image">
            <img src={profileImg} alt="Abenelek Gulellate" />
          </div>
        </div>

        <div className="home-highlights">
          <div className="highlight-card">
            <h3>Front-End &amp; WordPress</h3>
            <p>
              HTML, CSS, JavaScript, React &amp; WordPress site customization
            </p>
          </div>
          <div className="highlight-card">
            <h3>Databases &amp; IT Support</h3>
            <p>
              MySQL, SQL Server, Windows OS setup &amp; troubleshooting
            </p>
          </div>
          <div className="highlight-card">
            <h3>Creative &amp; Visuals</h3>
            <p>
              Photoshop, Illustrator, InDesign &amp; social media visuals
            </p>
          </div>
        </div>

        <div className="quick-info">
          <div className="info-item">
            <span>Email</span>
            <strong>abemelekmelek@gmail.com</strong>
          </div>
          <div className="info-item">
            <span>Phone</span>
            <strong>0985388982</strong>
          </div>
          <div className="info-item">
            <span>Location</span>
            <strong>Addis Ababa, Ethiopia</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;