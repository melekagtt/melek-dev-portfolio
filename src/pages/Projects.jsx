import { Link } from "react-router-dom";

const projectsList = [
  {
    title: "Rental Marketplace Platform (Front-End)",
    category: "Web & Front-End Development",
    description:
      "Responsive front-end web interface for browsing rental listings, filtering options, and navigating user flows cleanly.",
    tools: ["HTML5", "react", "next jsx", "Responsive UI"],
    linkLabel: "Open Project Link →",
    projectUrl: "https://github.com/melekagtt",
  },
  {
    title: "Custom WordPress Website",
    category: "WordPress Development",
    description:
      "Designed and customized a WordPress website with tailored layouts, typography, pages, and essential plugins for smooth navigation.",
    tools: ["WordPress", "Theme Customization", "Layout Design"],
    linkLabel: "Open Project Link →",
    projectUrl: "https://your-wordpress-project-link.com",
  },
  {
    title: "Promotional Graphics & Social Media Visuals",
    category: "Digital Marketing",
    description:
      "Created clean promotional banners, social media posts, and visual assets tailored for digital campaigns.",
    tools: ["content strategist", "content creator", "Social Media management",],
    linkLabel: "Open Project Link →",
    projectUrl: "https://your-graphic-design-link.com",
  },
  {
    title: "Brand Identity & Print Layout Showcase",
    category: "Graphic Design",
    description:
      "Designed visual mockups, photo edits, and clean layout compositions using Adobe creative tools.",
    tools: ["Adobe Photoshop", "Adobe InDesign", "Photo Editing"],
    linkLabel: "Open Project Link →",
    projectUrl: "https://your-second-graphic-link.com",
  },
];

function Projects() {
  return (
    <section className="projects-page">
      <div className="section-header">
        <p className="tag">Portfolio</p>
        <h1>My Projects</h1>
        <p className="section-subtitle">
          Selected work across Web / Front-End development, WordPress
          websites, and graphic design with direct project links.
        </p>
      </div>

      <div className="projects-grid">
        {projectsList.map((project) => (
          <article key={project.title} className="project-card">
            <span className="project-category">{project.category}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="skill-tags">
              {project.tools.map((tool) => (
                <span key={tool} className="skill-tag">
                  {tool}
                </span>
              ))}
            </div>
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noreferrer"
              className="demo-link"
            >
              {project.linkLabel}
            </a>
          </article>
        ))}
      </div>

      <div className="actions">
        <Link to="/contact" className="btn primary">
          Contact Me
        </Link>
        <Link to="/services" className="btn secondary">
          Skills &amp; Services
        </Link>
      </div>
    </section>
  );
}

export default Projects;