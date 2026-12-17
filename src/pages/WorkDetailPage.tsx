import { ArrowLeft } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { projects } from "../data/portfolio";
import { Button } from "../components/Button";

export function WorkDetailPage() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1) {
    return <Navigate to="/work" replace />;
  }

  const project = projects[index];
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <section className="lento-section lento-section--white subpage-top">
      <div className="lento-container">
        <div className="detail-layout">
          <aside className="detail-sidebar">
            <Link to="/work" className="back-btn" aria-label="Back to all projects">
              <ArrowLeft size={16} />
            </Link>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <span className="t-label-upper" style={{ color: "var(--color-zinc-500)" }}>
                {project.service}
              </span>
              <h1 className="t-h2">{project.title}</h1>
              <p className="t-body-m" style={{ margin: 0 }}>
                {project.summary}
              </p>
            </div>

            {(project.githubUrl || project.liveUrl) && (
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {project.liveUrl && (
                  <Button label="Live site" href={project.liveUrl} variant="primary" size="sm" />
                )}
                {project.githubUrl && (
                  <Button label="GitHub" href={project.githubUrl} variant="secondary" size="sm" />
                )}
              </div>
            )}

            <div className="detail-meta-row">
              <div className="detail-meta-item">
                <span className="t-label-upper" style={{ color: "var(--color-zinc-500)" }}>
                  Industry
                </span>
                <span className="t-body-s" style={{ color: "var(--color-zinc-900)" }}>
                  {project.industry}
                </span>
              </div>
              <div className="detail-meta-item">
                <span className="t-label-upper" style={{ color: "var(--color-zinc-500)" }}>
                  Year
                </span>
                <span className="t-body-s" style={{ color: "var(--color-zinc-900)" }}>
                  {project.year}
                </span>
              </div>
              <div className="detail-meta-item">
                <span className="t-label-upper" style={{ color: "var(--color-zinc-500)" }}>
                  Timeline
                </span>
                <span className="t-body-s" style={{ color: "var(--color-zinc-900)" }}>
                  {project.timeline}
                </span>
              </div>
              <div className="detail-meta-item">
                <span className="t-label-upper" style={{ color: "var(--color-zinc-500)" }}>
                  Result
                </span>
                <span className="t-body-s" style={{ color: "var(--color-zinc-900)" }}>
                  {project.result}
                </span>
              </div>
            </div>
          </aside>

          <div>
            <div className="detail-cover">
              <img src={project.coverImage} alt={project.coverAlt} />
            </div>

            <div className="detail-body">
              {project.sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="t-h3" style={{ marginBottom: "10px" }}>
                    {section.heading}
                  </h2>
                  <p className="t-body-m" style={{ margin: 0 }}>
                    {section.body}
                  </p>
                </div>
              ))}

              <div>
                <h2 className="t-h3" style={{ marginBottom: "12px" }}>
                  Technologies used
                </h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="t-label-upper"
                      style={{
                        padding: "8px 12px",
                        borderRadius: "8px",
                        backgroundColor: "var(--color-zinc-100)",
                        color: "var(--color-zinc-800)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="detail-nav">
          {prev && (
            <Link to={`/work/${prev.slug}`} className="detail-nav__card">
              <span className="t-label-upper" style={{ color: "var(--color-zinc-500)" }}>
                Previous project
              </span>
              <span className="t-h4">{prev.title}</span>
            </Link>
          )}
          {next && (
            <Link to={`/work/${next.slug}`} className="detail-nav__card detail-nav__card--next">
              <span className="t-label-upper" style={{ color: "var(--color-zinc-500)" }}>
                Next project
              </span>
              <span className="t-h4">{next.title}</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
