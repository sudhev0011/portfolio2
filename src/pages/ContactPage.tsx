import { useState, type FormEvent } from "react";
import { contactSteps, profile } from "../data/portfolio";
import { FaqSection } from "../components/FaqSection";
import { Button } from "../components/Button";

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Full-time role",
    timeline: "Immediate",
    message: "",
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <section className="lento-section lento-section--zinc subpage-top">
        <div className="lento-container">
          <div className="title-row">
            <h1 className="t-h1">Let’s</h1>
            <span className="t-h1 t-muted">talk.</span>
          </div>

          <div className="contact-layout">
            <div className="contact-info">
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span className="t-h4">Hello 👋</span>
                <p className="about-story-p">
                  Reach out about MERN stack roles, full-stack web projects, or backend collaborations. I reply within one working day.
                </p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <div>
                  <div className="t-body-s">Email</div>
                  <a
                    href={`mailto:${profile.email}`}
                    style={{ textDecoration: "underline", color: "var(--color-zinc-900)" }}
                  >
                    {profile.email}
                  </a>
                </div>
                <div>
                  <div className="t-body-s">Availability</div>
                  <div>{profile.availability}</div>
                </div>
                <div>
                  <div className="t-body-s">Based in</div>
                  <div>{profile.location}</div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span className="t-label-upper" style={{ color: "var(--color-zinc-500)" }}>
                  What happens next
                </span>
                {contactSteps.map((step) => (
                  <div key={step.number} className="contact-step">
                    <span className="t-label-upper" style={{ color: "var(--color-zinc-400)" }}>
                      {step.number}
                    </span>
                    <span className="t-label-upper" style={{ color: "var(--color-zinc-900)" }}>
                      {step.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label className="form-field">
                  <span className="form-label">Name</span>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </label>

                <label className="form-field">
                  <span className="form-label">Email</span>
                  <input
                    type="email"
                    required
                    className="form-input"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </label>
              </div>

              <div className="form-row">
                <label className="form-field">
                  <span className="form-label">Project type</span>
                  <select
                    className="form-input"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  >
                    <option value="Full-time role">Full-time role</option>
                    <option value="Full-stack web app">Full-stack web app</option>
                    <option value="Backend & API architecture">Backend &amp; API architecture</option>
                    <option value="Freelance project">Freelance project</option>
                    <option value="Something else">Something else</option>
                  </select>
                </label>

                <label className="form-field">
                  <span className="form-label">Timeline</span>
                  <select
                    className="form-input"
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  >
                    <option value="Immediate">Immediate</option>
                    <option value="Within 1 month">Within 1 month</option>
                    <option value="1 to 3 months">1 to 3 months</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </label>
              </div>

              <label className="form-field">
                <span className="form-label">Tell me about your project</span>
                <textarea
                  required
                  className="form-input form-textarea"
                  placeholder="Share details about the role, project, or stack..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </label>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                {submitted ? (
                  <span className="t-body-s" style={{ color: "var(--color-accent)" }}>
                    Message captured locally. For direct email, reach out at {profile.email}.
                  </span>
                ) : (
                  <span />
                )}
                <Button label={submitted ? "Sent" : "Send message"} type="submit" variant="primary" size="md" showArrow={false} />
              </div>
            </form>
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
