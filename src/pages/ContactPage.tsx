import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { contactSteps, profile } from "../data/portfolio";
import { FaqSection } from "../components/FaqSection";
import { Button } from "../components/Button";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const INITIAL_FORM = {
  name: "",
  email: "",
  projectType: "Full-time role",
  timeline: "Immediate",
  message: "",
};

export function ContactPage() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);

  function updateField<K extends keyof typeof INITIAL_FORM>(key: K, value: string) {
    if (status === "success" || status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }
    setFormData((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setStatus("error");
      setStatusMessage(
        `Email delivery is not configured yet. Please reach out directly at ${profile.email}.`
      );
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio inquiry from ${formData.name.trim()} (${formData.projectType})`,
          from_name: `${profile.fullName} Portfolio`,
          name: formData.name.trim(),
          email: formData.email.trim(),
          replyto: formData.email.trim(),
          project_type: formData.projectType,
          timeline: formData.timeline,
          message: formData.message.trim(),
          botcheck: botcheck ? "1" : "",
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to send message. Please try again.");
      }

      setStatus("success");
      setStatusMessage("Thanks! Your message has been sent — I’ll reply within one working day.");
      setFormData(INITIAL_FORM);
    } catch (err) {
      setStatus("error");
      setStatusMessage(
        err instanceof Error
          ? `${err.message} You can also email ${profile.email}.`
          : `Could not send message. You can also email ${profile.email}.`
      );
    }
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
                <div>
                  <div className="t-body-s">Resume</div>
                  <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                    <Link
                      to="/resume"
                      style={{ textDecoration: "underline", color: "var(--color-zinc-900)" }}
                    >
                      View online
                    </Link>
                    <a
                      href={profile.resumeUrl}
                      download={profile.resumeFileName}
                      style={{ textDecoration: "underline", color: "var(--color-zinc-900)" }}
                    >
                      Download PDF
                    </a>
                  </div>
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
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                style={{ display: "none" }}
                aria-hidden="true"
              />

              <div className="form-row">
                <label className="form-field">
                  <span className="form-label">Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    className="form-input"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                  />
                </label>

                <label className="form-field">
                  <span className="form-label">Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    className="form-input"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                  />
                </label>
              </div>

              <div className="form-row">
                <label className="form-field">
                  <span className="form-label">Project type</span>
                  <select
                    name="projectType"
                    className="form-input"
                    value={formData.projectType}
                    onChange={(e) => updateField("projectType", e.target.value)}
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
                    name="timeline"
                    className="form-input"
                    value={formData.timeline}
                    onChange={(e) => updateField("timeline", e.target.value)}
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
                  name="message"
                  required
                  className="form-input form-textarea"
                  placeholder="Share details about the role, project, or stack..."
                  value={formData.message}
                  onChange={(e) => updateField("message", e.target.value)}
                />
              </label>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                {status === "success" ? (
                  <span className="form-status form-status--success" role="status">
                    {statusMessage}
                  </span>
                ) : status === "error" ? (
                  <span className="form-status form-status--error" role="alert">
                    {statusMessage}
                  </span>
                ) : (
                  <span />
                )}
                <Button
                  label={
                    status === "submitting"
                      ? "Sending..."
                      : status === "success"
                        ? "Sent"
                        : "Send message"
                  }
                  type="submit"
                  variant="primary"
                  size="md"
                  showArrow={false}
                  disabled={status === "submitting"}
                />
              </div>
            </form>
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
