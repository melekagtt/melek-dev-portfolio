import { Link } from "react-router-dom";
import aboutPhoto from "../assets/about-photo.jpg";

const strengths = [
  "Communication",
  "Teamwork",
  "Creativity",
  "Problem Solving",
];

function About() {
  return (
    <section className="about-page">
      <div className="about-grid">
        <div className="about-image">
          <img
            src={aboutPhoto}
            alt="Abenelek Gulellate"
            className="about-photo-sm"
          />
        </div>

        <div className="about-content">
          <p className="tag">About Me</p>
          <h1>Abenelek Gulellate</h1>

          <p>
            I am a passionate Computer Science graduate with a strong interest
            in Web Development, Front-End Development, and Database Management.
            I have practical experience in IT Support, website development, and
            graphic design using Photoshop.
          </p>

          <p>
            I enjoy learning new technologies, solving problems, and creating
            user-friendly digital solutions. I am a hardworking, creative, and
            motivated individual who values teamwork, continuous learning, and
            professional growth.
          </p>

          <p>
            My goal is to develop my technical skills and build innovative
            solutions that make a positive impact.
          </p>

          <div className="strengths-box">
            <h3>Professional Strengths</h3>
            <div className="strengths-list">
              {strengths.map((item) => (
                <span key={item} className="strength-badge">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="actions">
            <Link to="/services" className="btn primary">
              Skills &amp; Services
            </Link>
            <Link to="/contact" className="btn secondary">
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;