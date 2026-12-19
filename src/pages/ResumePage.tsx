import { ArrowUpRight, Download, ExternalLink, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { experience, profile, projects, strengths } from "../data/portfolio";
import { Button } from "../components/Button";

export function ResumePage() {
  return (
    <section className="lento-section lento-section--zinc subpage-top">
      <div className="lento-container">
        <div className="title-row">
          <h1 className="t-h1">Resume</h1>
          <span className="t-h1 t-muted">&amp; CV.</span>
        </div>

        <div className="about-layout">
          <aside className="about-sidebar">
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <span className="t-label-upper" style={{ color: "var(--color-zinc-500)" }}>
                {profile.role}
              </span>
              <p className="about-intro" style={{ margin: 0 }}>
                <span>{profile.fullName}. </span>
                <span className="t-muted">{profile.availability}</span>
              </p>
              <p className="t-body-s" style={{ margin: 0 }}>
                Based in {profile.location} · Languages: {profile.languages.join(", ")}
              </p>
            </div>

            <div className="about-resume-actions">
              <Button
                label="Download PDF"
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                variant="primary"
                size="md"
                showArrow={false}
                icon={<Download size={14} strokeWidth={2} aria-hidden="true" />}
              />
              <Button
                label="Open PDF tab"
                href={profile.resumeUrl}
                variant="secondary"
                size="md"
                showArrow={false}
                icon={<ExternalLink size={14} strokeWidth={2} aria-hidden="true" />}
              />
            </div>

            <div className="detail-meta-row">
              <div className="detail-meta-item">
                <span className="t-label-upper" style={{ color: "var(--color-zinc-500)" }}>
                  Document
                </span>
                <span className="t-body-s" style={{ color: "var(--color-zinc-900)" }}>
                  {profile.resumeFileName}
                </span>
              </div>
              <div className="detail-meta-item">
                <span className="t-label-upper" style={{ color: "var(--color-zinc-500)" }}>
                  Direct Email
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="t-body-s"
                  style={{ color: "var(--color-zinc-900)", textDecoration: "underline" }}
                >
                  {profile.email}
                </a>
              </div>
            </div>

            <div>
              <Button label="Get in touch" to="/contact" variant="secondary" size="sm" />
            </div>
          </aside>

          <div className="about-content">
            <div className="resume-frame">
              <div className="resume-frame__bar">
                <div className="resume-frame__file">
                  <FileText size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>{profile.resumeFileName}</span>
                </div>
                <div className="resume-frame__bar-actions">
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="resume-frame__link"
                  >
                    Open
                    <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                  </a>
                  <a
                    href={profile.resumeUrl}
                    download={profile.resumeFileName}
                    className="resume-frame__link"
                  >
                    Download
                    <Download size={13} strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <object
                data={`${profile.resumeUrl}#view=FitH`}
                type="application/pdf"
                className="resume-frame__embed"
                aria-label={`${profile.fullName} Resume PDF`}
              >
                <div className="resume-frame__fallback">
                  <FileText size={28} strokeWidth={1.6} aria-hidden="true" />
                  <p className="t-body-m" style={{ margin: 0, textAlign: "center" }}>
                    Inline PDF preview is unavailable on this browser. Open or download the PDF directly below.
                  </p>
                  <div className="about-resume-actions">
                    <Button
                      label="Download PDF"
                      href={profile.resumeUrl}
                      download={profile.resumeFileName}
                      variant="primary"
                      size="md"
                      showArrow={false}
                      icon={<Download size={14} strokeWidth={2} aria-hidden="true" />}
                    />
                    <Button label="Open in browser" href={profile.resumeUrl} variant="secondary" size="md" />
                  </div>
                </div>
              </object>
            </div>

            <div className="about-block">
              <h2 className="t-h3">Experience &amp; education</h2>
              <div>
                {experience.map((item) => (
                  <div key={item.role} className="exp-row">
                    <span className="exp-row__role">{item.role}</span>
                    <span className="exp-row__org">{item.organization}</span>
                    <span className="exp-row__period">{item.period}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-block">
              <h2 className="t-h3">Featured engineering work</h2>
              <div className="strengths-grid">
                {projects.map((project) => (
                  <Link key={project.slug} to={`/work/${project.slug}`} className="strength-card resume-project-card">
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", alignItems: "baseline" }}>
                      <h3 className="t-h4">{project.title}</h3>
                      <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                    </div>
                    <p className="t-body-s" style={{ margin: 0 }}>
                      {project.result}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="about-block">
              <h2 className="t-h3">Core capabilities</h2>
              <div className="strengths-grid">
                {strengths.map((item) => (
                  <div key={item.title} className="strength-card">
                    <h3 className="t-h4">{item.title}</h3>
                    <p className="t-body-s" style={{ margin: 0 }}>
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
