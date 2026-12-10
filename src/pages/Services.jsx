import { Link } from "react-router-dom";

const skillsList = [
  "HTML & CSS",
  "JavaScript",
  "WordPress",
  "MySQL & Database Management",
  "Adobe Photoshop",
   "react",
   "node js",
  "Windows OS Support",
  "Social Media Management",
  "Communication Skills",
];

const servicesList = [
  {
    title: "Website Design & Development",
    description:
      "Clean, responsive, and modern website design and development tailored to user needs.",
  },
  {
    title: "WordPress Website Design",
    description:
      "Customizing WordPress themes, layouts, and content for functional and easy-to-manage websites.",
  },
  {
    title: "Graphic Design & Photo Editing",
    description:
      "Creating visual layouts, promotional materials, and brand assets alongside retouching, color adjustment, cropping, and crisp image preparation using Adobe tools.",
  },
  {
    title: "Social Media Management",
    description:
      "Organizing posts, visual content, and engaging social media presence.",
  },
  {
    title: "IT Support & Troubleshooting",
    description:
      "Diagnosing and resolving everyday computer, system, and Windows OS issues efficiently.",
  },
  {
    title: "Software Installation",
    description:
      "Installing, configuring, and verifying operating systems, drivers, and essential applications.",
  },
];

const strengthsList = [
  "Communication",
  "Teamwork",
  "Creativity",
  "Problem Solving",
];

function Services() {
  return (
    <section className="services-page">
      <div className="section-header">
        <p className="tag">Capabilities</p>
        <h1>Skills & Services</h1>
        <p className="section-subtitle">
          Minimal, clean, and practical skills across web design, databases,
          creative tools, and IT support.
        </p>
      </div>

      <div className="capabilities-block">
        <h2>Skills</h2>
        <div className="skill-tags">
          {skillsList.map((skill) => (
            <span key={skill} className="skill-tag">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="capabilities-block">
        <h2>Services</h2>
        <div className="services-grid">
          {servicesList.map((service) => (
            <div key={service.title} className="service-card">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="strengths-box">
        <h3>Professional Strengths</h3>
        <div className="strengths-list">
          {strengthsList.map((item) => (
            <span key={item} className="strength-badge">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="actions">
        <Link to="/projects" className="btn primary">
          View Projects
        </Link>
        <Link to="/contact" className="btn secondary">
          Contact Me
        </Link>
      </div>
    </section>
  );
}

export default Services;