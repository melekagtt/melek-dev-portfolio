import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-wordmark">
            MELEK<span className="brand-accent">.DEV</span>
          </span>
          <p className="footer-copy">
            © {new Date().getFullYear()} Abenelek Gulellate. All rights reserved.
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer Navigation">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services &amp; Skills</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;