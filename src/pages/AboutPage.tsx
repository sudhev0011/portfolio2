import { Download, FileText, Mail } from "lucide-react";
import { coreTools, experience, profile, strengths } from "../data/portfolio";
import { Button } from "../components/Button";
import { GitHubIcon, LinkedInIcon, StackIcon } from "../components/StackIcons";

export function AboutPage() {
  return (
    <section className="lento-section lento-section--zinc subpage-top">
      <div className="lento-container">
        <div className="title-row">
          <h1 className="t-h1">About</h1>
          <span className="t-h1 t-muted">Me.</span>
        </div>

        <div className="about-layout">
          <aside className="about-sidebar">
            <div className="about-monogram" aria-label={profile.fullName}>
              {profile.monogram}
            </div>

            <p className="about-intro">
              <span>{profile.aboutHeadlinePrefix} </span>
              <span className="t-muted">{profile.aboutHeadlineMuted}</span>
            </p>

            <div className="socials-row">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Sudhev Suresh on GitHub"
              >
                <GitHubIcon size={20} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Sudhev Suresh on LinkedIn"
              >
                <LinkedInIcon size={20} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="social-btn"
                aria-label="Email Sudhev Suresh"
              >
                <Mail size={20} strokeWidth={1.8} />
              </a>
            </div>

            <div className="about-resume-actions">
              <Button
                label="View resume"
                to="/resume"
                variant="primary"
                size="sm"
                showArrow={false}
                icon={<FileText size={14} strokeWidth={2} aria-hidden="true" />}
              />
              <Button
                label="Download CV"
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                variant="secondary"
                size="sm"
                showArrow={false}
                icon={<Download size={14} strokeWidth={2} aria-hidden="true" />}
              />
            </div>
          </aside>

          <div className="about-content">
            <div className="about-block">
              <h2 className="t-h3">My story</h2>
              {profile.storyParagraphs.map((para) => (
                <p key={para} className="about-story-p">
                  {para}
                </p>
              ))}
            </div>

            <div className="about-block">
              <h2 className="t-h3">Core strengths</h2>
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
              <h2 className="t-h3">Core tools &amp; stack</h2>
              <div className="tools-row">
                {coreTools.map((tool) => (
                  <div key={tool.name} className="tool-box" title={tool.name} aria-label={tool.name}>
                    <StackIcon name={tool.icon} size={30} />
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
