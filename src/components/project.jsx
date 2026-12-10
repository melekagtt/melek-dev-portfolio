const projects = [
  {
    id: 1,
    title: "Rental Marketplace Platform",
    stack: "Frontend • Web App",
    description:
      "Senior research web application built with responsive UI and coordinated team workflows.",
    github: "https://github.com/melekagtt",
  },
  {
    id: 2,
    title: "Database & Management Systems",
    stack: "MySQL • SQL Server",
    description:
      "Structured relational schemas, queries, and local development setups using WampServer and MAMP.",
    github: "https://github.com/melekagtt",
  },
  {
    id: 3,
    title: "IT Support & System Setup",
    stack: "Windows 8.1 / 10 / 11 • Troubleshooting",
    description:
      "Hands-on system installation, configuration, and technical support for daily workstation reliability.",
    github: "https://github.com/melekagtt",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2>Projects</h2>
      <p className="section-subtitle">
        Selected work across frontend development, databases, and IT support.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.id} className="project-card">
            <span className="project-stack">{project.stack}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View on GitHub →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;