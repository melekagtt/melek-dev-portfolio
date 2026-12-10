import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  }

  return (
    <section className="contact-page contact-font-lg">
      <div className="section-header">
        <p className="tag">Get In Touch</p>
        <h1>Contact Me</h1>
        <p className="section-subtitle">
          Have a project, job opportunity, or question? Send a message in the
          chat box or reach out directly.
        </p>
      </div>

      <div className="contact-grid contact-layout-gap">
        <div className="contact-info-card">
          <h3>Direct Contact</h3>
          <div className="info-item">
            <span className="label">Email</span>
            <p className="value">abemelekmelek@gmail.com</p>
          </div>
          <div className="info-item">
            <span className="label">Phone</span>
            <p className="value">0985388982</p>
          </div>
          <div className="info-item">
            <span className="label">Location</span>
            <p className="value">Addis Ababa, Ethiopia</p>
          </div>
        </div>

        <form className="contact-form chat-box" onSubmit={handleSubmit}>
          <h3>Send a Message</h3>

          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Your Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Chat / Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Type your message here..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn primary">
            Send Message
          </button>

          {submitted && (
            <p className="form-success">
              Thank you! Your message has been noted.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;